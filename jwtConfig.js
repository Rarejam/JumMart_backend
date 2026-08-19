const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyToken = async (req, res, next) => {
  //   authorization(lowercase): Bearer <token>
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization token not found" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "Access denied token missing" });
  }
  //verify jwt
  jwt.verify(token, process.env.SECRET_KEY, (err, payload) => {
    if (err) {
      return res.status(401).json(err);
    }
    req.user = payload;
    next();
  });
};
module.exports = verifyToken;
