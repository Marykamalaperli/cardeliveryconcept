// src/lib/portfolio.ts
// Thumbnails using Unsplash placeholders until client provides real YouTube video IDs
// API reference: https://developers.google.com/youtube/v3/docs/playlistItems/list

export interface PortfolioVideo {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: {
    default: string;
    medium: string;
    high: string;
    maxres?: string;
  };
  meta: {
    type: string;
    brand: string;
    playlistPosition: number;
    channelTitle: string;
    channelId: string;
    playlistId: string;
    videoOwnerChannelId?: string;
  };
}

export const portfolioVideos: PortfolioVideo[] = [
  {
    id: "placeholder-1",
    youtubeId: "placeholder-1",
    title: "Car Delivery — Hyundai Creta",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=480&q=80",
      high: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1280&q=80",
    },
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
  {
    id: "placeholder-2",
    youtubeId: "placeholder-2",
    title: "Bike Delivery — Royal Enfield Meteor",
    description: "Golden hour bike delivery shoot capturing the startup moment and key handover in full cinematic detail.",
    publishedAt: "2024-02-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=480&q=80",
      high: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1280&q=80",
    },
    meta: {
      type: "Bike Delivery",
      brand: "Royal Enfield",
      playlistPosition: 1,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
  {
    id: "placeholder-3",
    youtubeId: "placeholder-3",
    title: "Car Delivery — Tata Nexon",
    description: "Emotional family delivery moment captured with professional DSLR at golden hour outside the dealership.",
    publishedAt: "2024-03-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=480&q=80",
      high: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1280&q=80",
    },
    meta: {
      type: "Car Delivery",
      brand: "Tata",
      playlistPosition: 2,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
  {
    id: "placeholder-4",
    youtubeId: "placeholder-4",
    title: "Bike Delivery — KTM Duke 390",
    description: "High-energy KTM delivery reel with tracking shots, detail close-ups and the iconic engine startup moment.",
    publishedAt: "2024-04-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=480&q=80",
      high: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1280&q=80",
    },
    meta: {
      type: "Bike Delivery",
      brand: "KTM",
      playlistPosition: 3,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
  {
    id: "placeholder-5",
    youtubeId: "placeholder-5",
    title: "Car Delivery — Maruti Suzuki Brezza",
    description: "Family SUV delivery shoot with candid celebration moments, key handover and drive-away coverage.",
    publishedAt: "2024-05-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=480&q=80",
      high: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1280&q=80",
    },
    meta: {
      type: "Car Delivery",
      brand: "Maruti Suzuki",
      playlistPosition: 4,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
  {
    id: "placeholder-6",
    youtubeId: "placeholder-6",
    title: "Bike Delivery — Kawasaki Ninja 300",
    description: "Premium sports bike delivery reel featuring paint detail shots, exhaust close-ups and cinematic colour grading.",
    publishedAt: "2024-06-01T00:00:00Z",
    thumbnail: {
      default: "https://images.unsplash.com/photo-1525160354320-d8e92641c563?w=320&q=80",
      medium: "https://images.unsplash.com/photo-1525160354320-d8e92641c563?w=480&q=80",
      high: "https://images.unsplash.com/photo-1525160354320-d8e92641c563?w=680&q=80",
      maxres: "https://images.unsplash.com/photo-1525160354320-d8e92641c563?w=1280&q=80",
    },
    meta: {
      type: "Bike Delivery",
      brand: "Kawasaki",
      playlistPosition: 5,
      channelTitle: "Concept Photography",
      channelId: "",
      playlistId: "",
    },
  },
];


// ─── FUTURE API FETCH FUNCTION ───────────────────────────
// When ready, replace the static array above with this fetch:
//
// export async function getAllPortfolioVideos(): Promise<PortfolioVideo[]> {
//   const API_KEY = import.meta.env.YOUTUBE_API_KEY;
//   const PLAYLIST_ID = import.meta.env.YOUTUBE_PLAYLIST_ID;
//
//   const res = await fetch(
//     `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${PLAYLIST_ID}&key=${API_KEY}`
//   );
//
//   const data = await res.json();
//
//   return data.items.map((item: any) => ({
//     id: item.snippet.resourceId.videoId,
//     youtubeId: item.snippet.resourceId.videoId,
//     title: item.snippet.title,
//     description: item.snippet.description,
//     publishedAt: item.snippet.publishedAt,
//     thumbnail: {
//       default: item.snippet.thumbnails?.default?.url ?? "",
//       medium: item.snippet.thumbnails?.medium?.url ?? "",
//       high: item.snippet.thumbnails?.high?.url ?? "",
//       maxres: item.snippet.thumbnails?.maxres?.url,
//     },
//     meta: {
//       type: item.snippet.title.toLowerCase().includes("bike") ? "Bike Delivery" : "Car Delivery",
//       brand: extractBrand(item.snippet.title), // your own parser
//       playlistPosition: item.snippet.position,
//       channelTitle: item.snippet.channelTitle,
//       channelId: item.snippet.channelId,
//       playlistId: item.snippet.playlistId,
//       videoOwnerChannelId: item.snippet.videoOwnerChannelId,
//     },
//   }));
// }
