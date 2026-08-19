const createProductController = require("../controllers/createProductController");
const prisma = require("../libs/prisma");
const express = require("express");
const productRoute = express.Router();
const requireRealUser = require("../requireRealUser");

//Get all produts
productRoute.get("/", async (req, res) => {
  console.log("HIT PRODUCTS ROUTE");
  try {
    const products = await prisma.product.findMany({
      include: {
        images: true,
        category: true,
      },
      orderBy: {
        createdAt: "desc", // newest first
      },
      take: 12, // limit for landing page
    });

    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get category
productRoute.get("/category/:category", async (req, res) => {
  try {
    const { category } = req.params;

    const products = await prisma.product.findMany({
      where: {
        category: {
          name: { equals: category, mode: "insensitive" },
        },
      },
      include: {
        category: true,
        store: true,
        images: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Top Deals
productRoute.get("/top-deals", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { isTopDeal: true },
      include: {
        category: true,
        store: true,
        images: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// New Arrivals
productRoute.get("/new-arrivals", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { isNew: true },
      include: {
        category: true,
        store: true,
        images: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// Logged-in user's products
productRoute.get("/user", async (req, res) => {
  try {
    const userId = req.user.id;

    const products = await prisma.product.findMany({
      where: { userId },
      include: {
        category: true,
        store: true,
      },
    });

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
});

// get particular product
 productRoute.get("/:id", async (req, res) => {
  const { id } = req.params;
  console.log("produuct Id :", id);

  try {
    const data = await prisma.product.findUnique({
      where: {
        id: parseInt(id),
      },
      include: {
        category: true,
        store: true,
        images: true,
      },
    });

    console.log(data);
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

productRoute.post("/create", createProductController);

module.exports = productRoute;
