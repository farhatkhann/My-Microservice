require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require(
  "./src/database/connection"
);

const wishlistRoutes =
  require(
    "./src/api/wishlist"
  );

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use("/", wishlistRoutes);

const PORT =
  process.env.PORT || 8005;

app.listen(PORT, () => {

  console.log(
    `Wishlist Service running on ${PORT}`
  );

});