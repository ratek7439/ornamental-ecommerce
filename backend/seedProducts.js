// Seed script to populate the products collection with demo jewellery items.
// - Uses existing Product schema (no changes required).
// - Connects to MongoDB via MONGO_URI environment variable.
// - Optional flag: --clear to wipe existing products before inserting.

require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

// Helper: get Mongo URI (required)
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/giva";

// Define 15–20 realistic jewellery products with ORIGINAL content.
// Categories must match the existing enum: "rings", "earrings", "necklaces", "gifts".
const products = [
  {
    name: "Aurora Bloom Silver Ring",
    category: "rings",
    price: 1899,
    image: "ring-aurora-bloom.jpg",
    description:
      "Delicate sterling silver ring with a floral-inspired centerpiece, perfect for everyday elegance."
  },
  {
    name: "Starlit Halo Promise Ring",
    category: "rings",
    price: 2299,
    image: "ring-starlit-halo.jpg",
    description:
      "A dainty solitaire-style ring with a shimmering halo, crafted for meaningful moments."
  },
  {
    name: "Ethereal Dew Drop Ring",
    category: "rings",
    price: 1599,
    image: "ring-ethereal-dew.jpg",
    description:
      "Minimal band with a single dew-drop stone that adds a soft, graceful sparkle."
  },
  {
    name: "Moonmist Pearl Drop Earrings",
    category: "earrings",
    price: 1999,
    image: "earring-moonmist-pearl.jpg",
    description:
      "Classic drop earrings with luminous faux pearls that pair effortlessly with ethnic and western looks."
  },
  {
    name: "Serene Wave Huggie Hoops",
    category: "earrings",
    price: 1699,
    image: "earring-serene-wave.jpg",
    description:
      "Compact huggie hoops with soft wave detailing, designed for all‑day comfort."
  },
  {
    name: "Lumina Crystal Stud Set",
    category: "earrings",
    price: 1399,
    image: "earring-lumina-crystal.jpg",
    description:
      "Sparkling crystal studs that bring a subtle yet refined shine to everyday outfits."
  },
  {
    name: "Celestial Cluster Necklace",
    category: "necklaces",
    price: 2499,
    image: "necklace-celestial-cluster.jpg",
    description:
      "Layered pendant necklace inspired by a night sky of clustered stars, ideal for statement styling."
  },
  {
    name: "Roseglow Bar Pendant",
    category: "necklaces",
    price: 1799,
    image: "necklace-roseglow-bar.jpg",
    description:
      "Sleek bar pendant with a soft rose‑gold tone finish that complements minimalist wardrobes."
  },
  {
    name: "Harmony Link Chain",
    category: "necklaces",
    price: 1999,
    image: "necklace-harmony-link.jpg",
    description:
      "Lightweight link chain that sits beautifully on the collarbone, perfect for stacking or solo wear."
  },
  {
    name: "Twilight Charm Bracelet",
    category: "gifts",
    price: 2199,
    image: "bracelet-twilight-charm.jpg",
    description:
      "Charm bracelet with tiny star and heart motifs that makes a thoughtful gift for someone special."
  },
  {
    name: "Silkshine Sleek Bracelet",
    category: "gifts",
    price: 1599,
    image: "bracelet-silkshine-sleek.jpg",
    description:
      "Smooth, fluid bracelet that wraps comfortably around the wrist with a polished mirror finish."
  },
  {
    name: "Blush Petal Pendant Set",
    category: "gifts",
    price: 2899,
    image: "set-blush-petal.jpg",
    description:
      "Coordinated pendant and stud set with petal‑shaped stones, ideal for festive and wedding looks."
  },
  {
    name: "Vintage Lattice Ring",
    category: "rings",
    price: 1999,
    image: "ring-vintage-lattice.jpg",
    description:
      "Open‑work lattice ring that blends a vintage aesthetic with modern comfort."
  },
  {
    name: "Ocean Whisper Shell Earrings",
    category: "earrings",
    price: 1899,
    image: "earring-ocean-whisper.jpg",
    description:
      "Textured shell‑inspired earrings that instantly give coastal vacation vibes."
  },
  {
    name: "Midnight Glow Layered Necklace",
    category: "necklaces",
    price: 2699,
    image: "necklace-midnight-glow.jpg",
    description:
      "Layered necklace featuring mixed metal tones and a subtle midnight‑blue accent stone."
  },
  {
    name: "Radiant Orbit Bracelet",
    category: "gifts",
    price: 1899,
    image: "bracelet-radiant-orbit.jpg",
    description:
      "Circular motif bracelet with alternating polished and textured links for a modern look."
  },
  {
    name: "Sunrise Gleam Ring",
    category: "rings",
    price: 1799,
    image: "ring-sunrise-gleam.jpg",
    description:
      "Tapered band ring with a subtle sunrise‑inspired stone arrangement, ideal for daily wear."
  },
  {
    name: "Ivory Petal Stud Earrings",
    category: "earrings",
    price: 1599,
    image: "earring-ivory-petal.jpg",
    description:
      "Floral stud earrings with soft ivory tones that flatter both casual and festive looks."
  }
];

async function seedProducts({ clear = false } = {}) {
  try {
    console.log("Connecting to MongoDB for product seeding...");
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    if (clear) {
      console.log("Clearing existing products...");
      await Product.deleteMany({});
      console.log("Existing products cleared");
    }

    console.log("Inserting demo products...");
    await Product.insertMany(products);
    console.log(`Inserted ${products.length} products successfully.`);
  } catch (err) {
    console.error("Error while seeding products:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

// CLI entry point
// Usage:
//   node seedProducts.js          -> insert products without clearing
//   node seedProducts.js --clear  -> clear existing products first, then insert
const args = process.argv.slice(2);
const shouldClear = args.includes("--clear");

seedProducts({ clear: shouldClear }).then(() => {
  process.exit();
});


