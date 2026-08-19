require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});

const express = require("express");
const deleteRoute = express.Router();

deleteRoute.delete("/", async (req, res) => {
  const userId = req.user.id;
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!user) {
      return res.status(404).json("User not found");
    }
    await prisma.user.delete({
      where: {
        id: userId,
      },
    });
    return res.status(200).json("User successfully deleted");
  } catch (error) {
    console.log(error);
    return res.status(500).json("Internal Server Error");
  }
});

module.exports = deleteRoute;
