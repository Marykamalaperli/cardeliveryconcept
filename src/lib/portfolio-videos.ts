// src/lib/portfolio.ts
// Thumbnails served directly from YouTube's image CDN — no API key required.
// Pattern: https://img.youtube.com/vi/{youtubeId}/maxresdefault.jpg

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

/** Build YouTube thumbnail URLs for a given video ID — no API key needed. */
function ytThumb(id: string) {
  const base = `https://img.youtube.com/vi/${id}`;
  return {
    default: `${base}/default.jpg`,       // 120×90
    medium:  `${base}/mqdefault.jpg`,     // 320×180
    high:    `${base}/hqdefault.jpg`,     // 480×360
    maxres:  `${base}/maxresdefault.jpg`, // 1280×720
  };
}

const PLAYLIST_ID = "PLLKJq4W6GdyVdhm4xj8A_2Q7s8NWDNzby";
const CHANNEL_TITLE = "Concept Photography Events";

export const portfolioVideos: PortfolioVideo[] = [
  {
    id: "sW5GRxlAepQ",
    youtubeId: "sW5GRxlAepQ",
    title: "Car Delivery — Hyundai Creta",
    description: "A cinematic car delivery shoot capturing the key handover moment at the Hyderabad showroom.",
    publishedAt: "2024-01-01T00:00:00Z",
    thumbnail: ytThumb("sW5GRxlAepQ"),
    meta: {
      type: "Car Delivery",
      brand: "Hyundai",
      playlistPosition: 0,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "M-yf-s77KiY",
    youtubeId: "M-yf-s77KiY",
    title: "Bike Delivery — Royal Enfield Meteor",
    description: "Golden hour bike delivery shoot capturing the startup moment and key handover in full cinematic detail.",
    publishedAt: "2024-02-01T00:00:00Z",
    thumbnail: ytThumb("M-yf-s77KiY"),
    meta: {
      type: "Bike Delivery",
      brand: "Royal Enfield",
      playlistPosition: 1,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "hkr5znQ3BSM",
    youtubeId: "hkr5znQ3BSM",
    title: "Car Delivery — Tata Nexon",
    description: "Emotional family delivery moment captured with professional DSLR at golden hour outside the dealership.",
    publishedAt: "2024-03-01T00:00:00Z",
    thumbnail: ytThumb("hkr5znQ3BSM"),
    meta: {
      type: "Car Delivery",
      brand: "Tata",
      playlistPosition: 2,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "qsdDBS2EFac",
    youtubeId: "qsdDBS2EFac",
    title: "Bike Delivery — KTM Duke 390",
    description: "High-energy KTM delivery reel with tracking shots, detail close-ups and the iconic engine startup moment.",
    publishedAt: "2024-04-01T00:00:00Z",
    thumbnail: ytThumb("qsdDBS2EFac"),
    meta: {
      type: "Bike Delivery",
      brand: "KTM",
      playlistPosition: 3,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "rnXYTQjDPMU",
    youtubeId: "rnXYTQjDPMU",
    title: "Delivery Shoot",
    description: "Cinematic car delivery shoot by Concept Photography Events.",
    publishedAt: "2024-05-01T00:00:00Z",
    thumbnail: ytThumb("rnXYTQjDPMU"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 4,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "TIbhEOPbaYo",
    youtubeId: "TIbhEOPbaYo",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-06-01T00:00:00Z",
    thumbnail: ytThumb("TIbhEOPbaYo"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 5,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "GjphuMXxYCM",
    youtubeId: "GjphuMXxYCM",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-07-01T00:00:00Z",
    thumbnail: ytThumb("GjphuMXxYCM"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 6,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "N4otOcm1y7k",
    youtubeId: "N4otOcm1y7k",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-08-01T00:00:00Z",
    thumbnail: ytThumb("N4otOcm1y7k"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 7,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "2t_FMgN7JbQ",
    youtubeId: "2t_FMgN7JbQ",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-09-01T00:00:00Z",
    thumbnail: ytThumb("2t_FMgN7JbQ"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 8,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "-Q5QiVizHB8",
    youtubeId: "-Q5QiVizHB8",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-10-01T00:00:00Z",
    thumbnail: ytThumb("-Q5QiVizHB8"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 9,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "tLLdmHuE_9I",
    youtubeId: "tLLdmHuE_9I",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-11-01T00:00:00Z",
    thumbnail: ytThumb("tLLdmHuE_9I"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 10,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "FZLUpVixtFQ",
    youtubeId: "FZLUpVixtFQ",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2024-12-01T00:00:00Z",
    thumbnail: ytThumb("FZLUpVixtFQ"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 11,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "d63VobLx1vw",
    youtubeId: "d63VobLx1vw",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2025-01-01T00:00:00Z",
    thumbnail: ytThumb("d63VobLx1vw"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 12,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
  {
    id: "Hy_S86vFfHE",
    youtubeId: "Hy_S86vFfHE",
    title: "Delivery Shoot",
    description: "Professional delivery shoot captured by Concept Photography Events.",
    publishedAt: "2025-02-01T00:00:00Z",
    thumbnail: ytThumb("Hy_S86vFfHE"),
    meta: {
      type: "Car Delivery",
      brand: "",
      playlistPosition: 13,
      channelTitle: CHANNEL_TITLE,
      channelId: "",
      playlistId: PLAYLIST_ID,
    },
  },
];

// ─── FUTURE API FETCH FUNCTION ───────────────────────────
// When ready, replace the static array above with this fetch.
// The ytThumb() helper above can be removed once the API supplies thumbnail URLs directly.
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
//       medium:  item.snippet.thumbnails?.medium?.url  ?? "",
//       high:    item.snippet.thumbnails?.high?.url    ?? "",
//       maxres:  item.snippet.thumbnails?.maxres?.url,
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