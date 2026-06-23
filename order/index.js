require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();
const orderRoutes = require("./src/api/order");

const connectDB = require("./src/database/connection");

app.use(cors());

app.use(express.json());

connectDB();

app.use("/", orderRoutes);

const PORT =
  process.env.PORT;

app.listen(PORT, () => {
  console.log(
    `Order Service running on ${PORT}`
  );
});