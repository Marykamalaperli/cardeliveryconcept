export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  content: string;
  meta: {
    audience: string;
    brand: string;
    category: string;
    date: string;
  };
}

const LOCAL_MOCK_POSTS: BlogPost[] = [
  {
    slug: "porsche-gt3rs-aerodynamics-breakdown",
    title: "Sculpting Air: Capturing the Aggressive Aerodynamics of the GT3 RS",
    description: "An editorial deep dive into visualizing active downforce and carbon flow structures through precise high-speed tracking and controlled trackside strobe setups.",
    thumbnail: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Motorsport Enthusiasts", brand: "Porsche", category: "Trackside Editorial", date: "May 2026" },
    content: `
      <h2>The Creative Blueprint</h2>
      <p>Capturing a vehicle designed purely by wind tunnels requires more than standard panning shots. The objective was to accentuate the sheer physical scale of the active rear wing and front wheel arch ventilation cutouts on the current-generation GT3 RS.</p>
      <h2>Lighting the Silhouette</h2>
      <p>We utilized a multi-strobe rig triggered via wireless transmitters synchronized at high shutter speeds to freeze dirt, track debris, and tire deformation under heavy cornering loads. By placing modifiers low to the tarmac, we raked light across the carbon fiber elements, emphasizing texturing that typically gets crushed in natural ambient daylight.</p>
      <h2>Post-Production Engineering</h2>
      <p>The tone curve was systematically compressed in the shadow midtones to maintain that signature moody, premium asphalt texture, while keeping color fidelity perfectly true to the manufacturer's launch-spec paint code.</p>
    `
  },
  {
    slug: "audi-e-tron-gt-cyberpunk-aesthetic",
    title: "Neon Shadows: Framing the Audi RS e-tron GT in Cyberpunk Environments",
    description: "Explorations in architectural neon reflections, wet concrete compositions, and color grading techniques designed to emphasize futuristic electric vehicle engineering.",
    thumbnail: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Tech Early-Adopters", brand: "Audi", category: "Commercial Urban", date: "April 2026" },
    content: `
      <h2>The Neon Architecture</h2>
      <p>Electric performance vehicles belong in environments that reflect their power source. We tracked down multi-level parking structures in deep urban zones, waiting for post-rain surface pooling to double our environmental light sources natively.</p>
      <h2>Managing Reflective Surfaces</h2>
      <p>With an entirely glass roof structure and metallic paint layers, reflections can become incredibly chaotic. Utilizing specialized linear polarizing filters allowed us to systematically isolate which body curves absorbed the ambient neon greens and magentas, transforming reflections into crisp accent lines.</p>
    `
  },
  {
    slug: "ferrari-roma-minimalist-lux",
    title: "La Nuova Dolce Vita: Minimalist Luxury with the Ferrari Roma",
    description: "Stripping away high-contrast drama to focus entirely on clean classic silhouettes, gentle studio ambient wraps, and soft neutral color spaces.",
    thumbnail: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Luxury Collectors", brand: "Ferrari", category: "Studio Minimalist", date: "March 2026" },
    content: `
      <h2>Timeless Design Proportions</h2>
      <p>The Ferrari Roma is a throwback to historical grand tourers. It demands soft, gentle lighting gradients that replicate late afternoon coastal transitions. We bypassed high-intensity lighting modifiers entirely, choosing instead to bounce raw light off giant flat-white diffusion boundaries.</p>
      <h2>Compositional Restraint</h2>
      <p>Every frame was captured with long focal length cinema glass, compressing spatial background distances and keeping the structural proportions of the body panels flawlessly straight and free from distortion.</p>
    `
  },
  {
    slug: "land-rover-defender-rugged-textures",
    title: "Dust & Grit: Texture Engineering with the Land Rover Defender",
    description: "Stochastic lighting approaches designed to celebrate earth, high-altitude dust particulate, and matte paint finishes in remote overland locations.",
    thumbnail: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Adventure Community", brand: "Land Rover", category: "Expedition Document", date: "March 2026" },
    content: `
      <h2>Embracing the Elements</h2>
      <p>Clean paint finishes look beautiful in showrooms, but off-road heritage requires grime. We took the Defender straight into dry lake beds, creating our own dust atmospheric columns by staging wide-radius drift tracking maneuvers right before sun-down.</p>
      <h2>Harnessing Backlighting</h2>
      <p>By positioning the setting sun directly behind the vehicle, every airborne dust particle glowed, creating a natural, highly atmospheric separation layer between the background mountainside and the car's stark silhouette.</p>
    `
  },
  {
    slug: "bmw-m4-high-speed-motion",
    title: "Dynamic Drift: Perfecting the Art of High-Speed Rolling Shots",
    description: "Technical configuration breakdowns of specialized chase-car gimbal tracking systems and car-to-car camera stabilization arrays at triple-digit speeds.",
    thumbnail: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Performance Drivers", brand: "BMW M", category: "Action Tracking", date: "February 2026" },
    content: `
      <h2>The Pursuit Rig</h2>
      <p>True rolling shots require absolute physical sync between the camera vehicle and the subject. We deployed custom electronic three-axis isolation stabilizers mounted directly to a modified tracking vehicle to maintain crisp structural focuses at speed.</p>
      <h2>Calculating Shutter Speed Ratios</h2>
      <p>The sweet spot for high-speed motion blurs requires matching your camera's shutter speed closely to the exact velocity of the subject wheels. This balances wheel-spinning motion while locked onto tracking panel surfaces cleanly.</p>
    `
  },
  {
    slug: "aston-martin-vantage-british-mood",
    title: "British Racing Dark: Low-Key High-Contrast Moody Atmospheric Sets",
    description: "Utilizing dense morning fog layers and cold woodland environments to create dark, cinematic narratives for performance sports models.",
    thumbnail: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Purist Investors", brand: "Aston Martin", category: "Cinematic Location", date: "January 2026" },
    content: `
      <h2>The Fog Layer Narrative</h2>
      <p>Cold mountain gaps provide natural ambient softboxes. We took advantage of low-visibility cloud cover to envelop the body panels in a cold tint, contrasted gently by pulling the warm tail-light arrays into clear focus.</p>
      <h2>The Dark Color Strategy</h2>
      <p>To pull out deep British Racing Green tones, we carefully calculated our exposure ranges to clip lower blacks while maintaining clean luminance along the vehicle's sweeping hip lines.</p>
    `
  },
  {
    slug: "tesla-roadster-minimalist-future",
    title: "Zero Emissions, Infinite Light: Studio Light Painting the Future",
    description: "Long exposure performance experiments mapping structural trajectories using hand-held fiber optic light bars over clean carbon backdrops.",
    thumbnail: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
    meta: { audience: "Futurists", brand: "Tesla", category: "Experimental Studio", date: "January 2026" },
    content: `
      <h2>Tracing the Geometry</h2>
      <p>Light painting allows us to artificially draw attention to styling profiles that don't yet exist in typical production runs. In a completely blackened soundstage, we ran continuous physical sweeps over the vehicle frame during 30-second exposure holds.</p>
      <h2>Vector Line Precision</h2>
      <p>Every stroke of light acted as a physical vector path, tracing the absolute minimalism of aerodynamic surfaces to hint at electric energy and forward momentum without physical background distraction.</p>
    `
  }
];

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return LOCAL_MOCK_POSTS;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return LOCAL_MOCK_POSTS.find((post) => post.slug === slug);
}