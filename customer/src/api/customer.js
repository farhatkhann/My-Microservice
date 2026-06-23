const express = require("express");
const router = express.Router();

const UserAuth = require("../middleware/auth");

const CustomerService = require("../services/customer-service");

const service = new CustomerService();

/*
|--------------------------------------------------------------------------
| CREATE CUSTOMER
|--------------------------------------------------------------------------
*/
router.post("/create", async (req, res) => {
  try {
    const { authId, email, phone } = req.body;

    const { data } = await service.CreateCustomer({
      authId,
      email,
      phone,
    });

    res.status(201).json(data);

  } catch (err) {

    res.status(400).json({
      message: err.message,
    });

  }
});

/*
|--------------------------------------------------------------------------
| ADD ADDRESS
|--------------------------------------------------------------------------
*/
router.post("/address", UserAuth, async (req, res) => {
  try {

    const { _id } = req.user;

    const { street, postalCode, city, country } = req.body;

    const { data } = await service.AddNewAddress(_id, {
      street,
      postalCode,
      city,
      country,
    });

    res.json(data);

  } catch (err) {

    res.status(400).json({
      message: err.message,
    });

  }
});

/*
|--------------------------------------------------------------------------
| PROFILE
|--------------------------------------------------------------------------
*/
router.get("/profile", UserAuth, async (req, res) => {
  try {

    const { _id } = req.user;

    const { data } = await service.GetProfile({
      _id,
    });

    res.json(data);

  } catch (err) {

    res.status(400).json({
      message: err.message,
    });

  }
});

/*
|--------------------------------------------------------------------------
| SHOPPING DETAILS
|--------------------------------------------------------------------------
*/
router.get("/shoping-details", UserAuth, async (req, res) => {
  try {

    const { _id } = req.user;

    const { data } = await service.GetShopingDetails(_id);

    res.json(data);

  } catch (err) {

    res.status(400).json({
      message: err.message,
    });

  }
});

/*
|--------------------------------------------------------------------------
| WISHLIST
|--------------------------------------------------------------------------
*/
router.get("/wishlist", UserAuth, async (req, res) => {
  try {

    const { _id } = req.user;

    const { data } = await service.GetWishList(_id);

    res.json(data);

  } catch (err) {

    res.status(400).json({
      message: err.message,
    });

  }
});

module.exports = router;