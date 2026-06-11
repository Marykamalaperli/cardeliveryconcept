// src/lib/cms.ts
// Blog post data sourced from: Car_delivery_photography_blogs.pdf

import carDelivery from "../assets/images/blog/car-delivery-photography.jpg";
import bikeDelivery from "../assets/images/blog/bike-delivery-photography.jpg";
import dslrVsPhone from "../assets/images/blog/dslr-vs-phone.webp";

export const thumbnailMap = {
  "/images/blog/car-delivery-guide.jpg": carDelivery,
  "/images/blog/bike-delivery-photography.jpg": bikeDelivery,
  "/images/blog/dslr-vs-phone-photography.jpg": dslrVsPhone,
};

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  meta: {
    category: string;
    audience: string;
    brand: string;
    date: string;
  };
  content: string;
}

const posts: BlogPost[] = [
  {
    slug: "car-delivery-photography-hyderabad-guide",
    title: "How to Make Your New Car Delivery Day Unforgettable: A Complete Guide for Hyderabad Car Buyers",
    description:
      "The day you pick up your new car is special. But most people leave that day to chance — no proper planning, no professional documentation. Here's how to do it right.",
    thumbnail: "/images/blog/car-delivery-guide.jpg",
    meta: {
      category: "Car Delivery",
      audience: "New Car Buyers",
      brand: "Concept Photography",
      date: "2024",
    },
    content: `
      <p>The day you pick up your new car is special. Whether it's a budget hatchback, a mid-size SUV, or a luxury sedan, the moment you hold those keys in your hands is something you'll remember for the rest of your life. But most people in Hyderabad leave that day to chance — no proper planning, no professional documentation, and at the end of it all, a handful of blurry photos that don't capture how they actually felt.</p>

      <h2>Step 1: Plan Your Delivery Day in Advance</h2>
      <p>Talk to your showroom in advance. Ask them about the best time for a delivery — ideally when the floor isn't crowded. Morning hours are often ideal for car delivery photography in Hyderabad because the light is softer and the showroom is quieter.</p>
      <ul>
        <li>Invite your family. Especially parents, your partner, or close friends. These group moments make the most emotional and visually compelling photos.</li>
        <li>Wear something you'll be proud to look back on. You're about to be in photos you'll share for years.</li>
        <li>Book your photographer in advance. Contact your car delivery photographer in Hyderabad at least 2–3 days before. At Concept Photography, we also accommodate same-day bookings depending on availability.</li>
      </ul>

      <h2>Step 2: Choose the Right Photography Package</h2>
      <p><strong>Car Delivery – Video + Photo (₹6,000)</strong></p>
      <p>The complete package. You get 50–100 RAW photos professionally edited, plus a 1 to 1.5-minute cinematic delivery reel. Perfect for people who want both a photo album and a video reel to share on social media.</p>
      <p><strong>Car Delivery – Video Only (₹5,000)</strong></p>
      <p>Ideal for those who primarily want to share content on Instagram Reels or YouTube Shorts. A fully edited, cinematic reel with colour grading and background music.</p>
      <p><strong>Bike Delivery – Video + Photo (₹5,000)</strong></p>
      <p>Same full-service coverage designed for bike delivery photography in Hyderabad. Whether it's a Royal Enfield, a KTM, a Honda, or a premium sports bike — your delivery deserves the same treatment.</p>

      <h2>Step 3: What the Photographer Will Capture</h2>
      <ul>
        <li>The arrival moment — the first time you see your car unveiled</li>
        <li>The key handover — captured from multiple angles</li>
        <li>Exterior detail shots — grille, headlights, side profile, wheels</li>
        <li>Interior shots — dashboard, steering wheel, infotainment screen</li>
        <li>Family and candid moments — genuine smiles, hugs, excitement</li>
        <li>The drive-away — the first moments of you driving out of the showroom</li>
      </ul>

      <h2>Step 4: Think About Your Social Media Content</h2>
      <p>Your new car delivery reel is the modern version of sending out announcement cards. When planning your content, think about:</p>
      <ul>
        <li><strong>Instagram Reels:</strong> Vertical (9:16) format, ideally 30–60 seconds, with trending music</li>
        <li><strong>YouTube Shorts:</strong> Great for reaching new audiences</li>
        <li><strong>WhatsApp Status:</strong> A shorter cut, 30 seconds max, for personal circles</li>
      </ul>
      <p>Our team edits your content in all the formats you need, so you don't have to worry about resizing or reformatting anything.</p>

      <h2>Step 5: Preserve the Memory for the Long Term</h2>
      <ul>
        <li>Print your favourite photos — a physical frame on your wall has a weight that a screen never can.</li>
        <li>Create a photo album — something you'll show your children one day.</li>
        <li>Save the original files — back up all RAW photos and video files on a hard drive or cloud storage.</li>
      </ul>
      <p>At Concept Photography, we deliver all files in high-quality digital format, fully edited and ready to use however you like.</p>

      <h2>Why Hyderabad Car Buyers Are Choosing Professional Delivery Photography</h2>
      <p>Car ownership in Hyderabad is at an all-time high, with premium and luxury segment sales rising every year. Social media culture has made visual documentation a natural part of life milestones. A ₹5,000–₹6,000 photography package is a tiny fraction of the cost of the car itself — but the memories last far longer.</p>
    `,
  },
  {
    slug: "bike-delivery-photography-hyderabad",
    title: "Bike Delivery Photography in Hyderabad: Why Your Two-Wheeler Moment Deserves a Cinematic Shoot",
    description:
      "In Hyderabad, getting a new bike isn't just a purchase — it's a statement. Here's why your bike delivery moment deserves the same cinematic treatment as a car delivery.",
    thumbnail: "/images/blog/bike-delivery-photography.jpg",
    meta: {
      category: "Bike Delivery",
      audience: "Bike Buyers",
      brand: "Concept Photography",
      date: "2024",
    },
    content: `
      <p>In Hyderabad, getting a new bike isn't just a purchase — it's a statement. Whether you've picked up a Royal Enfield Bullet, a sleek KTM Duke, a premium Honda CB or Kawasaki — the moment you take delivery of that bike is significant.</p>
      <p>Yet, most bike buyers walk away from their delivery day with nothing more than a rushed selfie outside the showroom or a grainy phone video. At Concept Photography, we believe your bike delivery moment deserves the same cinematic treatment as a car delivery — and we've built a package specifically for that.</p>

      <h2>What Our Bike Delivery Photography Package Includes</h2>

      <p><strong>Professional DSLR Photography</strong></p>
      <p>We capture 50–100 RAW photos of your delivery, including:</p>
      <ul>
        <li>Full bike exterior shots from multiple angles</li>
        <li>Detail shots: headlamp, exhaust, fuel tank badge, wheel design, instrument cluster</li>
        <li>Key handover moment</li>
        <li>Candid and posed shots with your bike</li>
        <li>Family or friends celebration shots</li>
      </ul>

      <p><strong>Cinematic Video Reel</strong></p>
      <p>A fully edited 1 to 1.5-minute cinematic reel with colour grading, background music, smooth transitions, and storytelling-style editing. Ready for Instagram Reels, YouTube Shorts, and WhatsApp Status.</p>

      <p><strong>Fast Turnaround</strong></p>
      <p>Final edited photos and video delivered within 24 hours in high-quality digital format.</p>

      <h2>The Detail Shots That Make a Bike Delivery Reel Stand Out</h2>
      <ul>
        <li><strong>Paint and finish:</strong> The metallic flake in a Royal Enfield's colour, the matte finish on a KTM, the deep gloss of a Kawasaki — professional cameras capture paint quality that makes viewers stop scrolling.</li>
        <li><strong>Engine and exhaust detail:</strong> Close-up shots of the engine casing, the exhaust pipe, the cylinder fins — beauty shots that tell the story of the machine's engineering.</li>
        <li><strong>Instrument cluster:</strong> Whether it's an analog dial or a full-colour TFT display — a close-up of the instrument panel at first startup is powerful.</li>
        <li><strong>The startup moment:</strong> The sound of the engine firing up combined with the visual of the exhaust puff and the rider's reaction creates genuinely emotional content.</li>
      </ul>

      <h2>Every Bike Looks Incredible on Camera</h2>
      <p>We've heard some buyers say, <em>"My bike isn't fancy enough for a professional shoot."</em> This is completely wrong.</p>
      <p>Here's the truth: every bike looks incredible on camera when shot professionally. A Bajaj Pulsar at golden hour with a DSLR and proper angles looks like an advertisement campaign. We've created stunning content for:</p>
      <ul>
        <li><strong>Budget bikes:</strong> Bajaj Pulsar, TVS Apache, Hero Splendor</li>
        <li><strong>Mid-range bikes:</strong> Honda CB300R, KTM 200 Duke, Yamaha MT-15</li>
        <li><strong>Premium bikes:</strong> Royal Enfield Meteor, KTM 390 Duke, Kawasaki Ninja 300</li>
        <li><strong>Superbikes:</strong> Kawasaki Z900, Triumph Street Triple, Ducati Scrambler</li>
      </ul>

      <h2>Tips for the Perfect Bike Delivery Shoot</h2>
      <ul>
        <li><strong>Choose the right time of day.</strong> Early morning or late afternoon (golden hour) produces the most visually stunning results.</li>
        <li><strong>Keep the showroom area clean.</strong> Ask showroom staff to clear the area around your bike for the key shots.</li>
        <li><strong>Bring someone to be in the photos with you.</strong> Having a partner, parent, or close friend adds emotional depth.</li>
        <li><strong>Discuss music preferences with the videographer.</strong> The background track sets the entire mood of your reel.</li>
        <li><strong>Let the photographer direct you.</strong> Trust the process — the results always look better when the subject isn't overthinking it.</li>
      </ul>
    `,
  },
  {
    slug: "car-delivery-photography-vs-diy-phone-shoots",
    title: "Car Delivery Photography vs. DIY Phone Shoots: What's the Real Difference?",
    description:
      "You've just taken delivery of your new car. Someone pulls out their phone. Two weeks later you watch someone else's cinematic reel get 50,000 views. Here's what made the difference.",
    thumbnail: "/images/blog/dslr-vs-phone-photography.jpg",
    meta: {
      category: "Photography Tips",
      audience: "Car & Bike Owners",
      brand: "Concept Photography",
      date: "2024",
    },
    content: `
      <p>You've just taken delivery of your new car. Someone pulls out their phone and takes a few photos. You post it on Instagram and get a few likes. Two weeks later, you watch a reel from someone else's car delivery — smooth tracking shots, cinematic colour grading, perfect music. It has 50,000 views.</p>
      <p>What was the difference? Simple: they hired a professional car delivery photographer. You didn't.</p>

      <h2>Equipment: DSLR vs. Smartphone</h2>

      <p><strong>The Phone Camera Reality</strong></p>
      <p>Modern smartphones take impressive photos in ideal conditions. But a new car delivery is rarely in ideal conditions. Showroom floors typically have mixed artificial lighting, large reflective surfaces, and crowds creating visual clutter. In these conditions, smartphone cameras struggle — they over-expose shiny surfaces, create colour casts, and produce flat-looking video.</p>

      <p><strong>The DSLR Advantage</strong></p>
      <p>At Concept Photography, we use professional DSLR cameras with dedicated lenses:</p>
      <ul>
        <li>Wide-angle lenses for full car shots that create dramatic perspectives</li>
        <li>Prime lenses for close-up detail shots with beautiful bokeh</li>
        <li>Stabilised shooting for smooth video footage without shakiness</li>
      </ul>
      <p>The difference in image quality — colour accuracy, dynamic range, sharpness, depth — is not subtle. It's the difference between a photo that looks like a memory and one that looks like a professional automotive campaign.</p>

      <h2>The Composition and Framing Gap</h2>

      <p><strong>What Most People Do With a Phone</strong></p>
      <p>Most people at a car delivery take photos from standing height, point the camera directly without thinking about background or lighting, miss key emotional moments because they're participating in them, and end up with similar-looking photos that don't tell a story.</p>

      <p><strong>What a Professional Sees</strong></p>
      <ul>
        <li><strong>Angles:</strong> Low angles make cars look powerful. Side profiles at the right distance show the car's lines. Close-ups of the grille or headlamps create mystery.</li>
        <li><strong>Light direction:</strong> Using showroom lighting creatively — letting it highlight the paint and create visual drama rather than fighting against it.</li>
        <li><strong>Storytelling sequence:</strong> Building from first glimpse to key handover to full reveal to drive-away — photos and video tell a story, not just document a moment.</li>
        <li><strong>Decisive moments:</strong> The exact second you see the car for the first time. The precise moment the key lands in your palm. These micro-moments require attention that someone distracted by celebration cannot provide.</li>
      </ul>

      <h2>Video Editing: The Biggest Quality Gap</h2>
      <p>Our car delivery video editing process involves:</p>
      <ul>
        <li><strong>Colour grading:</strong> A custom colour grade enhancing the car's paint, creating a cinematic mood, and ensuring visual consistency throughout the reel.</li>
        <li><strong>Music selection:</strong> The right track transforms a good video into an emotionally resonant one.</li>
        <li><strong>Pacing and cuts:</strong> When to cut, when to hold, when to slow down — a well-paced reel feels effortless.</li>
        <li><strong>Multiple format exports:</strong> 9:16 for Instagram Reels, 16:9 for YouTube, square for Facebook — all ready to post.</li>
      </ul>

      <h2>The Social Media Performance Gap</h2>
      <p>Professionally shot and edited car delivery reels consistently outperform DIY phone videos on social media because:</p>
      <ul>
        <li>Higher video quality triggers platform algorithms to push content to wider audiences</li>
        <li>Viewers watch professional content longer, boosting engagement metrics</li>
        <li>Cinematic content is more likely to be saved and shared</li>
        <li>Professional thumbnails get more clicks on YouTube</li>
      </ul>

      <h2>The Cost Reality Check</h2>
      <p>Let's put the cost of Concept Photography's car delivery package in perspective:</p>
      <p><strong>Car Delivery Photo + Video package: ₹6,000</strong></p>
      <p>That's approximately 0.5%–1% of the cost of even a budget car. When you've invested ₹8 lakhs to ₹80 lakhs in a vehicle, spending ₹6,000 to document the delivery day properly is not an expense — it's a logical extension of the investment. And unlike the car, which will depreciate over time, the photos and video appreciate in sentimental value every year.</p>
    `,
  },
];

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  return posts;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  console.log(`Fetching post with slug: ${slug}`);
  return posts.find((post) => post.slug === slug);
}
