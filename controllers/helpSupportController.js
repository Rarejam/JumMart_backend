const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
require("dotenv").config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});

const helpSupportController = async (req, res) => {
  try {
    const { recipientEmail, content } = req.body;
    const senderId = req.user.id;

    console.log("REQ.USER:", req.user);

    if (!recipientEmail || !content) {
      return res
        .status(400)
        .json({ message: "Recipient and content required" });
    }

    const recipient = await prisma.user.findUnique({
      where: { email: recipientEmail },
    });

    if (!recipient) {
      return res.status(404).json({ message: "Recipient not found" });
    }
    if (recipient.id === senderId) {
      return res
        .status(400)
        .json({ message: "You cannot send a message to yourself" });
    }
    const message = await prisma.message.create({
      data: {
        senderId,
        recipientId: recipient.id,
        content,
      },
      include: {
        sender: true,
        recipient: true,
      },
    });

    res.status(201).json(message);
    console.log("help sent");
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = helpSupportController;
