require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./src/database/connection.js");

const authRoutes = require("./src/api/auth");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/customer", authRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});