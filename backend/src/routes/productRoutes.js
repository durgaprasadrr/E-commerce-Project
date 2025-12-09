import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// Seed sample products (for demo)
router.post("/seed", async (req, res) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) {
      return res.status(400).json({ message: "Products already seeded" });
    }

    const sampleProducts = [
      {
        name: "Wireless Headphones",
        description: "High quality wireless over-ear headphones.",
        price: 2999,
        image: "https://via.placeholder.com/300x200?text=Headphones",
        category: "Electronics"
      },
      {
        name: "Gaming Mouse",
        description: "Ergonomic RGB gaming mouse.",
        price: 1499,
        image: "https://via.placeholder.com/300x200?text=Gaming+Mouse",
        category: "Electronics"
      },
      {
        name: "Smart Watch",
        description: "Fitness tracking smartwatch with notifications.",
        price: 3999,
        image: "https://via.placeholder.com/300x200?text=Smart+Watch",
        category: "Wearables"
      }
    ];

    const created = await Product.insertMany(sampleProducts);
    res.status(201).json({ message: "Sample products added", data: created });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error seeding products" });
  }
});

export default router;
