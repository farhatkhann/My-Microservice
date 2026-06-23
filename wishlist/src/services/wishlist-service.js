const Wishlist = require("../database/models/Wishlist");
const axios = require("axios");
const config = require("../config");

async function getProduct(productId) {
  const response = await axios.get(`${config.PRODUCT_SERVICE}/${productId}`);
  return response.data;
}

class WishlistService {

  async AddToWishlist(customerId, productId) {
    const product = await getProduct(productId);
    if (!product) {
        throw new Error("Product not found");
    }
    let wishlist = await Wishlist.findOne({ customerId });
    if (!wishlist) {
      wishlist = await Wishlist.create({
          customerId,
          items: [],
        });
    }
    const exists = wishlist.items.find( item =>
          item.productId === productId
      );
    if (!exists) {
      wishlist.items.push({ productId });
      await wishlist.save();
    }

    return {
      data: wishlist,
    };
  }

  async RemoveFromWishlist(
    customerId,
    productId
  ) {

    const wishlist =
      await Wishlist.findOne({
        customerId,
      });

    if (!wishlist) {

      throw new Error(
        "Wishlist not found"
      );

    }

    wishlist.items =
      wishlist.items.filter(
        item =>
          item.productId !== productId
      );

    await wishlist.save();

    return {
      data: wishlist,
    };
  }

  async GetWishlist(
    customerId
  ) {

    const wishlist =
      await Wishlist.findOne({
        customerId,
      });

    return {
      data: wishlist,
    };
  }
}

module.exports = WishlistService;