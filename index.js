const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
require("dotenv").config();

const jwtConfig = require("./jwtConfig");
const signupRoute = require("./routes/signupRoute");
const loginRoute = require("./routes/loginRoute");
const guestRoute = require("./routes/guestRoute");
const deleteRoute = require("./routes/deleteRoute");
const productRoute = require("./routes/productRoute");
const adminRoute = require("./routes/adminRoute");
const helpSupportRoute = require("./routes/helpSupportRoute");
const requireRealUser = require("./requireRealUser");
const storeRoute = require("./routes/storeRoute");
const searchRoute = require("./routes/searchRoute");

// app.get("/", (req, res) => {
//   res.send("this is the index route and I am just texting some shi");
// });

app.use("/api/signup", signupRoute);
app.use("/api/login", loginRoute);
app.use("/api/guest", guestRoute);
app.use("/api/delete", jwtConfig, deleteRoute);
app.use("/api/products", jwtConfig, productRoute);
app.use("/api/admin", jwtConfig, adminRoute);
app.use("/api/help-support", jwtConfig, helpSupportRoute);
app.use("/api/stores", jwtConfig, storeRoute);
app.use("/api/products/search", jwtConfig, searchRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});
