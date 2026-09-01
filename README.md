# Car Delivery Videos — High-Level Architecture

## 1. System overview

The site is an Astro storefront/landing page, server-rendered on Cloudflare Workers, with a git-backed Keystatic admin panel for content editing and a minimal Cloudflare D1 database for capturing marketing leads (contact form submissions and WhatsApp CTA clicks).

```mermaid
flowchart LR
    Browser["Visitor<br/>Browser"] --> Worker["Cloudflare Worker<br/>Astro app (SSR + prerendered)"]
    Worker --> D1[("D1 database<br/>leads table")]
    Worker --> R2[("R2 bucket<br/>optimized media")]

    Admin["Keystatic Admin<br/>admin.cardeliveryvideos.com"] --> Repo["GitHub Repo<br/>content + code"]
    Repo --> Actions["GitHub Actions<br/>CI/CD"]
    Actions -->|"D1 migrations + wrangler deploy"| Worker
```

**Runtime path:** every visitor request is served by a single Cloudflare Worker running the built Astro app (mix of prerendered static routes and on-demand SSR routes). The Worker reads/writes the `leads` table in D1 and serves already-optimized images directly from the R2 bucket at `media.cardeliveryvideos.com` — no image processing happens at request time.

**Publish path:** content edits happen in Keystatic (`admin.cardeliveryvideos.com`), which is git-backed — every save is a commit to the GitHub repo. The dashboard's "Publish changes" button triggers a `workflow_dispatch` event (carrying a correlation `nonce` for tracking), which runs the same GitHub Actions workflow as a normal push: build, apply D1 migrations, and deploy to the Worker via `wrangler`.

**Note** To see the changes live, Individual pages after edits, save button and then Dashboard mounted `Publish Changes` button. Deploy time approx. 2 - 3 minutes, better go for publishing changes all at once. CI pipelone can be monitored after `Deployed  link` is visbile(Redirects to Github Actions page with success/failed workflow)  

---

## 2. Domains and subdomains

| Subdomain | Purpose | Notes |
|---|---|---|
| `cardeliveryvideos.com` (apex) | Main storefront/landing site | Canonical domain — all app-facing URLs should resolve here |
| `www.cardeliveryvideos.com` | Legacy/alias entry point | 301 redirect rule → apex, to avoid duplicate content and broken relative asset URLs |
| `admin.cardeliveryvideos.com` | Keystatic admin panel | Content editing UI, git-backed via GitHub storage |
| `media.cardeliveryvideos.com` | R2 public bucket | Serves pre-optimized images (blog heroes, portfolio photos, etc.) |

Nameservers point from GoDaddy (registrar only) to Cloudflare, which is authoritative for all DNS records and redirect rules above.

---

## 3. CI/CD pipeline

```mermaid
flowchart LR
    A["Push to main/development<br/>or Keystatic Publish click"] --> B["GitHub Actions<br/>checkout + install"]
    B --> C{"Branch?"}
    C -->|main| D["Apply D1 migrations<br/>car-delivery-leads-prod"]
    C -->|development| E["Apply D1 migrations<br/>car-delivery-leads-dev"]
    D --> F["wrangler deploy<br/>wrangler.prod.jsonc"]
    E --> G["wrangler deploy<br/>wrangler.dev.jsonc"]
```

Two trigger paths feed the same workflow:
- **Direct push** to `main` or `development` (content-only changes to `src/content/**` and `public/images/packages/**` are excluded via `paths-ignore`, since those are handled by the Keystatic publish flow instead).
- **`workflow_dispatch`** — fired by the "Publish changes" button in the Keystatic dashboard, carrying a `nonce` for correlating the triggering action with the resulting workflow run (shown in the custom `run-name`).

Branch determines the GitHub **Environment** (`production` for `main`, `development` for `development`), which scopes which secrets and environment variables are injected — this is also where the corresponding Cloudflare D1 database and `wrangler.*.jsonc` config are selected.

---

## 4. Environments

| | Development | Production |
|---|---|---|
| Branch | `development` | `main` |
| Cloudflare config | `wrangler.dev.jsonc` | `wrangler.prod.jsonc` |
| D1 database | `car-delivery-leads-dev` | `car-delivery-leads-prod` |
| GitHub Environment | `development` | `production` |
| Domain | (dev subdomain / preview) | `cardeliveryvideos.com` |

Environment variables and secrets are scoped per-GitHub-Environment, so production credentials are never exposed to development workflow runs and vice versa.

---

## 5. Data model

Cloudflare D1 (SQLite) stores only marketing lead capture data — no user accounts, no content (content lives in git via Keystatic).

```mermaid
erDiagram
    LEADS {
        integer id PK
        text source
        text name
        text email
        text phone
        text message
        text page
        text status
        integer created_at
    }
```

`source` is constrained to `contact_form` or `whatsapp_click`; `status` tracks lead lifecycle (`new` → `contacted` → `qualified` → `closed`). Indexes on `status` and `created_at` support the admin dashboard's lead list/filtering views.

---

## 6. Secrets management — recommendation

**Current setup (good, keep it):** `CLOUDFLARE_API_TOKEN` and `PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID` are stored as **GitHub Environment secrets**, scoped separately to the `production` and `development` environments. This is the correct mechanism for CI/CD — encrypted at rest, injected only into the workflow run that needs them, never printed in logs, and access-controlled by GitHub's own environment protection rules (you can require manual approval before a production deploy uses these, if you want that later).

**Do not use Google Drive, Docs, Sheets, or any general file-storage/office tool for credentials.** These aren't built for secret storage: no field-level encryption designed for this purpose, no automatic redaction, easy to accidentally share/export/leave a stale copy in someone's Downloads folder, and no audit trail of who accessed what, when.

**Recommended layering, if you need more than what GitHub Environments already gives you:**

1. **CI/build-time secrets** → keep in GitHub Environment secrets (already correct).
2. **Worker-runtime-only secrets** (something the deployed Worker needs at request time, not at build time — e.g. a third-party API key for lead notifications) → store via `wrangler secret put <NAME> --env production`, which puts it directly into the Worker's encrypted secret store, separate from your repo/CI entirely.
3. **Human-facing credential sharing** (the Cloudflare account password, the domain registrar login, anything a person needs to type into a browser rather than a CI job) → use a dedicated secrets manager built for teams: **1Password (Teams/Business)** or **Bitwarden (Organizations)** are the standard picks — encrypted vaults, per-item access control, audit logs, and secure sharing links that expire. If you want secrets manager sharing *into* CI as well (rather than raw GitHub secrets), **Doppler** is a good option that syncs into GitHub Actions.

For a project this size, (1) + (2) alone (which you're already 90% of the way to) is sufficient — a dedicated team vault (3) is worth adding once more than one person needs access to raw account credentials.

---

## 7. Out of scope (future) — YouTube sync

**Not built yet.** Documented here so the design intent isn't lost, and so it can be picked up later without re-deriving the approach.

### Problem

Portfolio videos are currently added one at a time by hand in Keystatic (`portfolio-videos` collection — paste in the YouTube ID, title, description, etc.). As the channel grows, this becomes repetitive busywork that duplicates data YouTube already has.

### Goal

Sync new videos from the Car Delivery Videos YouTube channel into the existing `portfolio-videos` content automatically — **without introducing a new database or a parallel content system.** The sync should write into the same git-backed content model everything else already uses, so it rides the existing CI/CD pipeline for free.

### Design

```mermaid
flowchart TB
    Cron["Cron trigger<br/>Scheduled Worker"] --> Sync["Sync Worker<br/>Cloudflare Worker"]
    Button["Sync button<br/>Admin dashboard"] --> Sync
    Sync --> YT["YouTube Data API<br/>channel video list"]
    Sync --> Repo["GitHub repo<br/>commit new videos"]
    Repo --> Pipeline["Existing CI/CD pipeline<br/>(see section 3)"]
```

**Two trigger paths, one Worker:**
- **Scheduled** — a separate, small Cloudflare Worker on a Cron Trigger (e.g. daily) calls the YouTube Data API's `playlistItems.list` (against the channel's uploads playlist) or `search.list`, diffs the results against what's already committed, and creates a new content file for anything new.
- **Manual** — a "YouTube Sync" button added to the Keystatic dashboard nav hits the same Worker on demand, for cases where you don't want to wait for the next scheduled run (e.g. right after publishing a new video).

**Why a separate Worker, not folded into the main site Worker:** keeps the sync logic (external API calls, GitHub write access, cron scheduling) isolated from the request-serving Worker — smaller blast radius if the sync logic breaks, and its own independent deploy/rollback.

**Why write to GitHub instead of a database:** the whole point is avoiding new infrastructure. A committed `.json` file under `src/content/portfolio-videos/` is indistinguishable, from the site's perspective, from a file a human added by hand in Keystatic — so no new read path, no new schema, and it shows up in the admin UI for manual edits/corrections afterward just like anything else.

### Open questions to resolve before building

- **GitHub write auth** — the sync Worker needs its own scoped GitHub credential (a fine-grained PAT or GitHub App) to commit files, stored per the secrets guidance in section 6 (`wrangler secret put`, not a repo secret, since this is runtime-only).
- **Dedup logic** — matching on YouTube video ID to avoid re-creating an entry that already exists (including ones a human has since hand-edited).
- **Category/type mapping** — `type` (Car Delivery / Bike Delivery) and `brand` currently need a human decision; the sync would need either a naming convention in YouTube titles to infer this, or default to a "needs review" state an editor confirms afterward.
- **YouTube API quota** — `search.list` is quota-expensive; `playlistItems.list` against the uploads playlist is far cheaper and should be preferred for routine polling.

---

## 8. Open items worth tracking

- `www` → apex redirect and `media.cardeliveryvideos.com` CNAME are Cloudflare-managed DNS/redirect rules, not app config — document them in this file if they ever change, since they're easy to lose track of.
- Confirm whether Cloudinary (`res.cloudinary.com/dellp9a4z/`, `res.cloudinary.com/dcnymdzis/`, still present in the CSP `img-src`/`media-src`) is still in active use, or a leftover from before R2 was adopted.
