require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./src/database/connection");

const productRoutes = require("./src/api/product");

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use("/", productRoutes);

const PORT = process.env.PORT || 8003;

app.listen(PORT, () => {
  console.log(
    `Product Service running on ${PORT}`
  );
});