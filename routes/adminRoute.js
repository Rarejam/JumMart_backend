// backend/routes/adminRoute.js
const express = require("express");
const adminRoute = express.Router();
require("dotenv").config();

adminRoute.get("/login", (req, res) => {
  res.send("This is the login admin route an shi");
});

adminRoute.post("/login", (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ message: "Password required" });

  if (password === process.env.ADMIN_PASSWORD) {
    return res.status(200).json({ message: "Login successful" });
  } else {
    return res.status(401).json({ message: "Incorrect password" });
  }
});

module.exports = adminRoute;
