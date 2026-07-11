// export interface PortfolioPhoto {
//   id: string;
//   title: string;
//   description: string;
//   imageUrl: string;
//   publishedAt: string;
//   meta: {
//     type: 'Car Delivery' | 'Bike Delivery' | 'Showroom Event';
//     brand: string;
//     location: string;
//   };
// }

// export const portfolioPhotos: PortfolioPhoto[] = [
//   {
//     id: "photo-1",
//     title: "The Midnight Unveiling Experience",
//     description: "Premium matte black SUV delivery under dramatic showroom spotlights with complete family celebration frames.",
//     imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=80",
//     publishedAt: "2026-06-15T00:00:00.000Z",
//     meta: { type: "Car Delivery", brand: "Mahindra Thar", location: "Kukatpally, Hyderabad" }
//   },
//   {
//     id: "photo-2",
//     title: "Supersonic Green Track Beast",
//     description: "Striking cinematic angles capturing the exact moment the keys to a brand new Kawasaki Ninja ZX-10R changed hands.",
//     imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200&q=80",
//     publishedAt: "2026-05-20T00:00:00.000Z",
//     meta: { type: "Bike Delivery", brand: "Kawasaki Ninja", location: "Gachibowli, Hyderabad" }
//   },
//   {
//     id: "photo-3",
//     title: "Luxury Redefined Handover",
//     description: "Capturing pristine details and candid smiles during an official premium sedan showroom key presentation ceremony.",
//     imageUrl: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&q=80",
//     publishedAt: "2026-04-10T00:00:00.000Z",
//     meta: { type: "Car Delivery", brand: "Audi India", location: "Secunderabad" }
//   },
//   {
//     id: "photo-4",
//     title: "Classic Retro Heritage Rollout",
//     description: "Exquisite details of a custom delivery configuration highlighting the vintage design profiles outdoors.",
//     imageUrl: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1200&q=80",
//     publishedAt: "2026-03-02T00:00:00.000Z",
//     meta: { type: "Bike Delivery", brand: "Royal Enfield", location: "Jubilee Hills" }
//   }
// ];


// export interface PortfolioPhoto {
//   id: string;
//   title: string;
//   subtitle: string;
//   imageUrl: string;
//   gridClass: string; // Dynamic layout assignment class
// }

// export const portfolioPhotos: PortfolioPhoto[] = [
//   {
//     id: "photo-1",
//     title: "THAR | HYDERABAD DELIVERY",
//     subtitle: "Thar Delivery Module",
//     imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
//     gridClass: "grid-tall" // Left side vertical feature
//   },
//   {
//     id: "photo-2",
//     title: "THAR | MS DELIVERY",
//     subtitle: "Showroom profile",
//     imageUrl: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600&q=80",
//     gridClass: "grid-small"
//   },
//   {
//     id: "photo-3",
//     title: "BMW M3 | UNVEILING",
//     subtitle: "Key handover close-up",
//     imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1000&q=80",
//     gridClass: "grid-wide" // Center premium landscape
//   },
//   {
//     id: "photo-4",
//     title: "NINJA Z900 | UNVEILING",
//     subtitle: "Superbike drape reveal",
//     imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1000&q=80",
//     gridClass: "grid-wide"
//   },
//   {
//     id: "photo-5",
//     title: "BIKES | NKPL DELIVERY",
//     subtitle: "Outdoor frame setup",
//     imageUrl: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
//     gridClass: "grid-small"
//   },
//   {
//     id: "photo-6",
//     title: "HYUNDAI CRETA | CELEBRATION",
//     subtitle: "Family traditional garland shot",
//     imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
//     gridClass: "grid-giant" // Massive center spotlight row block
//   },
//   {
//     id: "photo-7",
//     title: "NINJA Z900 | UNVEILING",
//     subtitle: "Showroom celebration",
//     imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80",
//     gridClass: "grid-small"
//   },
//   {
//     id: "photo-8",
//     title: "NINJA Z900 | UNVEILING",
//     subtitle: "Delivery day setup",
//     imageUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&q=80",
//     gridClass: "grid-small"
//   }
// ];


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