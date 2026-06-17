export const initialProducts = [
  {
    _id: "p1",
    name: "Aura Wireless Headphones",
    description: "Soft over-ear comfort, balanced sound and a battery that lasts through your longest playlists. Designed for commutes, study sessions and slow Sundays.",
    category: "Audio",
    brand: "Nova",
    price: 2499,
    comparePrice: 3499,
    stock: 18,
    rating: 4.8,
    reviewCount: 124,
    featured: true,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p2",
    name: "Slate Everyday Backpack",
    description: "A water-resistant backpack with a padded laptop sleeve and just enough pockets to keep daily life organised.",
    category: "Lifestyle",
    brand: "Carry Co.",
    price: 1799,
    comparePrice: 2299,
    stock: 27,
    rating: 4.6,
    reviewCount: 89,
    featured: true,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p3",
    name: "Luma Smart Desk Lamp",
    description: "A minimal LED lamp with adjustable warmth, five brightness levels and a handy USB-C charging port.",
    category: "Home",
    brand: "Luma",
    price: 1299,
    comparePrice: 1699,
    stock: 9,
    rating: 4.7,
    reviewCount: 67,
    featured: true,
    badge: "Few left",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p4",
    name: "Pulse Fitness Watch",
    description: "A lightweight everyday watch for heart rate, sleep and activity tracking, with seven-day battery life.",
    category: "Wearables",
    brand: "Pulse",
    price: 3299,
    comparePrice: 4499,
    stock: 14,
    rating: 4.5,
    reviewCount: 152,
    featured: true,
    badge: "New",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p5",
    name: "Drift Mechanical Keyboard",
    description: "Compact mechanical keyboard with satisfying tactile switches, warm backlighting and a tidy desktop footprint.",
    category: "Workspace",
    brand: "Drift",
    price: 2899,
    comparePrice: 3799,
    stock: 21,
    rating: 4.9,
    reviewCount: 211,
    featured: false,
    badge: "Top rated",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p6",
    name: "Terra Insulated Bottle",
    description: "Double-wall stainless steel that keeps drinks cold for 18 hours. No leaks, no condensation, no fuss.",
    category: "Lifestyle",
    brand: "Terra",
    price: 799,
    comparePrice: 999,
    stock: 35,
    rating: 4.4,
    reviewCount: 45,
    featured: false,
    badge: "Everyday pick",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p7",
    name: "Pebble Bluetooth Speaker",
    description: "Pocket-sized speaker with surprisingly full sound, an outdoor-friendly shell and 12 hours of playtime.",
    category: "Audio",
    brand: "Nova",
    price: 1499,
    comparePrice: 1999,
    stock: 24,
    rating: 4.3,
    reviewCount: 76,
    featured: false,
    badge: "25% off",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85"
  },
  {
    _id: "p8",
    name: "Cloud Ceramic Mug",
    description: "A softly speckled stoneware mug shaped by hand, with a comfortable handle and generous 350 ml capacity.",
    category: "Home",
    brand: "Sunday Studio",
    price: 599,
    comparePrice: 749,
    stock: 31,
    rating: 4.7,
    reviewCount: 38,
    featured: false,
    badge: "Handmade",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85"
  }
];

export const demoOrders = [
  {
    _id: "SN10428",
    createdAt: "2026-06-08T10:30:00.000Z",
    status: "shipped",
    total: 2578,
    items: [{ ...initialProducts[1], quantity: 1 }, { ...initialProducts[5], quantity: 1 }]
  },
  {
    _id: "SN10172",
    createdAt: "2026-05-21T15:10:00.000Z",
    status: "delivered",
    total: 1299,
    items: [{ ...initialProducts[2], quantity: 1 }]
  }
];

