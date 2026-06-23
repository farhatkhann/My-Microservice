const mongoose = require("mongoose");

const WishlistItemSchema =
  new mongoose.Schema({
    productId: String,
  });

const WishlistSchema =
  new mongoose.Schema(
    {
      customerId: {
        type: String,
        required: true,
      },

      items: [WishlistItemSchema],
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Wishlist",
  WishlistSchema
);