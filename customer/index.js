require("dotenv").config();

const express = require("express");
const cors = require("cors"); 

const connectDB = require(
  "./src/database/connection"
);

const customerRoutes = require(
  "./src/api/customer"
);

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use(
  "/customer",
  customerRoutes
);

const PORT =
  process.env.PORT;

app.listen(PORT, () => {
  console.log(
    `Customer Service running on ${PORT}`
  );
});