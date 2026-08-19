const express = require("express");
const prisma = require("../libs/prisma");

const searchRoute = express.Router();

searchRoute.get("/", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({ message: "Search query required" });
    }

    const products = await prisma.product.findMany({
      where: {
        title: {
          contains: query,
          mode: "insensitive",
        },
      },
      include: {
        images: true,
        category: true,
        store: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Search failed" });
  }
});

module.exports = searchRoute;
