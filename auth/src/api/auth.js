const express = require("express");
const router = express.Router();

const AuthService = require("../services/auth-service");

const service = new AuthService();

router.post("/signup", async (req, res) => {

  try {

    const { email, password, phone } = req.body;

    const { data } = await service.SignUp({
      email,
      password,
      phone,
    });

    res.status(201).json(data);

  } catch (err) {
    console.log("Error: ", err);
    res.status(400).json({
      message: err.message,
    });

  }
});

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const { data } = await service.SignIn({
      email,
      password,
    });

    res.json(data);

  } catch (err) {
    console.log("Error: ", err);
    res.status(400).json({
      message: err.message,
    });

  }
});

module.exports = router;