const express = require("express");

const router = express.Router();

const UserAuth = require(
  "../middleware/auth"
);

const WishlistService =
  require(
    "../services/wishlist-service"
  );

const service =
  new WishlistService();

router.put(
  "/wishlist",
  UserAuth,
  async (req, res) => {

    try {

      const { _id } =
        req.user;

      const { productId } =
        req.body;

      const { data } =
        await service.AddToWishlist(
          _id,
          productId
        );

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

router.delete(
  "/wishlist/:id",
  UserAuth,
  async (req, res) => {

    try {

      const { _id } =
        req.user;

      const { data } =
        await service.RemoveFromWishlist(
          _id,
          req.params.id
        );

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

router.get(
  "/wishlist",
  UserAuth,
  async (req, res) => {

    try {

      const { data } =
        await service.GetWishlist(
          req.user._id
        );

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

module.exports = router;