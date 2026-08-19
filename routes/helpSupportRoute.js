const helpSupportController = require("../controllers/helpSupportController");
const express = require("express");
const helpSupportRoute = express.Router();
const prisma = require("../libs/prisma");

helpSupportRoute.get("/inbox", async (req, res) => {
  try {
    const userId = req.user.id;

    const messages = await prisma.message.findMany({
      where: { recipientId: userId },
      include: { sender: true },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(messages);
    console.log("help recieved");
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

helpSupportRoute.post("/send", helpSupportController);

module.exports = helpSupportRoute;
