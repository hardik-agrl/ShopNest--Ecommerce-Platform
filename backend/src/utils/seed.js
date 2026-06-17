import "dotenv/config";
import { connectDatabase } from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

const products = [
  {
    name: "Aura Wireless Headphones",
    slug: "aura-wireless-headphones",
    description: "Comfortable over-ear headphones with rich sound and 32-hour battery life.",
    category: "Audio",
    brand: "Nova",
    price: 2499,
    comparePrice: 3499,
    stock: 18,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    featured: true,
    rating: 4.8,
    reviewCount: 124
  },
  {
    name: "Slate Everyday Backpack",
    slug: "slate-everyday-backpack",
    description: "A water-resistant backpack with a padded laptop sleeve and clean everyday design.",
    category: "Lifestyle",
    brand: "Carry Co.",
    price: 1799,
    comparePrice: 2299,
    stock: 27,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    featured: true,
    rating: 4.6,
    reviewCount: 89
  },
  {
    name: "Luma Smart Desk Lamp",
    slug: "luma-smart-desk-lamp",
    description: "Minimal LED desk lamp with adjustable warmth, brightness, and USB-C charging.",
    category: "Home",
    brand: "Luma",
    price: 1299,
    comparePrice: 1699,
    stock: 9,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    featured: true,
    rating: 4.7,
    reviewCount: 67
  },
  {
    name: "Pulse Fitness Watch",
    slug: "pulse-fitness-watch",
    description: "A lightweight fitness watch with heart rate, sleep, and activity tracking.",
    category: "Wearables",
    brand: "Pulse",
    price: 3299,
    comparePrice: 4499,
    stock: 14,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    featured: true,
    rating: 4.5,
    reviewCount: 152
  },
  {
    name: "Drift Mechanical Keyboard",
    slug: "drift-mechanical-keyboard",
    description: "Compact mechanical keyboard with tactile switches and warm white backlighting.",
    category: "Workspace",
    brand: "Drift",
    price: 2899,
    comparePrice: 3799,
    stock: 21,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    featured: false,
    rating: 4.9,
    reviewCount: 211
  },
  {
    name: "Terra Insulated Bottle",
    slug: "terra-insulated-bottle",
    description: "Double-wall stainless steel bottle that keeps drinks cold for up to 18 hours.",
    category: "Lifestyle",
    brand: "Terra",
    price: 799,
    comparePrice: 999,
    stock: 35,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
    featured: false,
    rating: 4.4,
    reviewCount: 45
  }
];

await connectDatabase();
await Promise.all([Product.deleteMany(), User.deleteMany()]);
await Product.insertMany(products);
await User.create([
  { name: "Student User", email: "student@example.com", password: "student123" },
  { name: "ShopNest Admin", email: "admin@shopnest.dev", password: "admin123", role: "admin" }
]);
console.log("Seeded products and demo accounts");
process.exit(0);
