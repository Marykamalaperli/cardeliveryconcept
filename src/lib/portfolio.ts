// src/lib/portfolio.ts
// All fields mapped for future YouTube Playlist API replacement
// API reference: https://developers.google.com/youtube/v3/docs/playlistItems/list

export interface PortfolioVideo {
  id: string;                  // YouTube video ID — maps to playlistItems[].snippet.resourceId.videoId
  youtubeId: string;           // Same as id — explicit alias for lite-youtube videoid prop
  title: string;               // maps to playlistItems[].snippet.title
  description: string;         // maps to playlistItems[].snippet.description
  publishedAt: string;         // maps to playlistItems[].snippet.publishedAt
  thumbnail: {
    default: string;           // maps to playlistItems[].snippet.thumbnails.default.url
    medium: string;            // maps to playlistItems[].snippet.thumbnails.medium.url
    high: string;              // maps to playlistItems[].snippet.thumbnails.high.url
    maxres?: string;           // maps to playlistItems[].snippet.thumbnails.maxres.url (if available)
  };
  meta: {
    type: string;              // "Car Delivery" | "Bike Delivery" — manually tagged or derived from title
    brand: string;             // Vehicle brand — manually tagged or parsed from title
    playlistPosition: number;  // maps to playlistItems[].snippet.position
    channelTitle: string;      // maps to playlistItems[].snippet.channelTitle
    channelId: string;         // maps to playlistItems[].snippet.channelId
    playlistId: string;        // maps to playlistItems[].snippet.playlistId
    videoOwnerChannelId?: string; // maps to playlistItems[].snippet.videoOwnerChannelId
  };
}

// Static data — replace getAllPortfolioVideos() body with YouTube API fetch when ready
export const portfolioVideos: PortfolioVideo[] = [
  {
    id: "jNQXAC9IVRw",
    youtubeId: "jNQXAC9IVRw",
    title: "Car Delivery — Hyundai Creta | Concept Photography",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: {
      default: "https://i.ytimg.com/vi/jNQXAC9IVRw/default.jpg",
      medium: "https://i.ytimg.com/vi/jNQXAC9IVRw/mqdefault.jpg",
      high: "https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg",
      maxres: "https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
    },
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: "Concept Photography",
      channelId: "REPLACE_WITH_CHANNEL_ID",
      playlistId: "REPLACE_WITH_PLAYLIST_ID",
    },
  },
  {
    id: "aqz-KE-bpKQ",
    youtubeId: "aqz-KE-bpKQ",
    title: "Bike Delivery — Royal Enfield Meteor | Concept Photography",
    description: "Golden hour bike delivery shoot capturing the startup moment and key handover in full cinematic detail.",
    publishedAt: "2024-02-01T00:00:00Z",
    thumbnail: {
      default: "https://i.ytimg.com/vi/aqz-KE-bpKQ/default.jpg",
      medium: "https://i.ytimg.com/vi/aqz-KE-bpKQ/mqdefault.jpg",
      high: "https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg",
      maxres: "https://i.ytimg.com/vi/aqz-KE-bpKQ/maxresdefault.jpg",
    },
    meta: {
      type: "Bike Delivery",
      brand: "Royal Enfield",
      playlistPosition: 1,
      channelTitle: "Concept Photography",
      channelId: "REPLACE_WITH_CHANNEL_ID",
      playlistId: "REPLACE_WITH_PLAYLIST_ID",
    },
  },
   {
    id: "jNQXAC9IVRw",
    youtubeId: "jNQXAC9IVRw",
    title: "Car Delivery — Hyundai Creta | Concept Photography",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: {
      default: "https://i.ytimg.com/vi/jNQXAC9IVRw/default.jpg",
      medium: "https://i.ytimg.com/vi/jNQXAC9IVRw/mqdefault.jpg",
      high: "https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg",
      maxres: "https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
    },
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: "Concept Photography",
      channelId: "REPLACE_WITH_CHANNEL_ID",
      playlistId: "REPLACE_WITH_PLAYLIST_ID",
    },
  },
   {
    id: "jNQXAC9IVRw",
    youtubeId: "jNQXAC9IVRw",
    title: "Car Delivery — Hyundai Creta | Concept Photography",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: {
      default: "https://i.ytimg.com/vi/jNQXAC9IVRw/default.jpg",
      medium: "https://i.ytimg.com/vi/jNQXAC9IVRw/mqdefault.jpg",
      high: "https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg",
      maxres: "https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
    },
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: "Concept Photography",
      channelId: "REPLACE_WITH_CHANNEL_ID",
      playlistId: "REPLACE_WITH_PLAYLIST_ID",
    },
  },
   {
    id: "jNQXAC9IVRw",
    youtubeId: "jNQXAC9IVRw",
    title: "Car Delivery — Hyundai Creta | Concept Photography",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: {
      default: "https://i.ytimg.com/vi/jNQXAC9IVRw/default.jpg",
      medium: "https://i.ytimg.com/vi/jNQXAC9IVRw/mqdefault.jpg",
      high: "https://i.ytimg.com/vi/jNQXAC9IVRw/hqdefault.jpg",
      maxres: "https://i.ytimg.com/vi/jNQXAC9IVRw/maxresdefault.jpg",
    },
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: "Concept Photography",
      channelId: "REPLACE_WITH_CHANNEL_ID",
      playlistId: "REPLACE_WITH_PLAYLIST_ID",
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
