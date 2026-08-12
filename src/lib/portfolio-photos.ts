export interface PortfolioPhoto {
  id: string;
  // title: string;
  // subtitle: string;
  imageUrl: string;
  gridClass: string; // Dynamic layout assignment class
}

export const portfolioPhotos: PortfolioPhoto[] = [
  {
    id: "photo-1",
    // title: "THAR | HYDERABAD DELIVERY",
    // subtitle: "Thar Delivery Module",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783758605/concept-photography-gallery-1_odf8tk.jpg?w=800&q=80",
    gridClass: "grid-tall" // Left side vertical feature
  },
  {
    id: "photo-2",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760161/concept-photography-gallery-2_kze7dg.jpg?w=1000&q=80",
    gridClass: "grid-wide"
  },
  {
    id: "photo-3",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760430/concept-photography-gallery-3_yw37js.jpg?w=600&q=80",
    gridClass: "grid-small" // Center premium landscape
  },
  {
    id: "photo-4",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760414/concept-photography-gallery-4_hzibmr.jpg?w=600&q=80",
    gridClass: "grid-small"
  },
  {
    id: "photo-5",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760371/concept-photography-gallery-5_fklqtc.jpg?w=1000&q=80",
    gridClass: "grid-wide"
  },
  {
    id: "photo-6",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760676/concept-photography-gallery-6_ltb3bk.jpg?w=1200&q=80",
    gridClass: "grid-giant" // Massive center spotlight row block
  },
  {
    id: "photo-7",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760823/concept-photography-gallery-7_izcztv.jpg?w=600&q=80",
    gridClass: "grid-small"
  },
  {
    id: "photo-8",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760822/concept-photography-gallery-8_wm274v.jpg?w=600&q=80",
    gridClass: "grid-small"
  },
   {
    id: "photo-9",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760820/concept-photography-gallery-9_luq3iu.jpg?w=1000&q=80",
    gridClass: "grid-wide"
  },
  {
    id: "photo-10",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760966/concept-photographt-gallery-10_gsw1bs.jpg?w=1000&q=80",
    gridClass: "grid-wide"
  },
   {
    id: "photo-11",
    imageUrl: "https://res.cloudinary.com/dcnymdzis/image/upload/v1783760964/concept-photography-gallery-11_ldblxt.jpg?w=1000&q=80",
    gridClass: "grid-wide"
  },
];