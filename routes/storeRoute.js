const express = require("express");
const prisma = require("../libs/prisma");

const storeRoute = express.Router();

// Get all stores
storeRoute.get("/", async (req, res) => {
  try {
    const stores = await prisma.store.findMany({
      select: {
        id: true,
        name: true,
        logo: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    res.status(200).json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get single store with its products
storeRoute.get("/:id", async (req, res) => {
  try {
    const storeId = parseInt(req.params.id);

    const store = await prisma.store.findUnique({
      where: { id: storeId },
      include: {
        products: {
          include: {
            images: true,
            category: true,
          },
        },
      },
    });

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.status(200).json(store);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = storeRoute;
