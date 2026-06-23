const Order = require("../database/models/Order");
const Cart = require("../database/models/Cart");
const axios = require("axios");
const config = require("../config");

async function getProduct(productId) {
  const response = await axios.get(`${config.PRODUCT_SERVICE}/${productId}`);
  return response.data;
}

async function getCustomer(token) {

    const response = await axios.get(
        `${config.CUSTOMER_SERVICE}/customer/profile`,
        {
            headers: {
                Authorization: token
            }
        }
    );

    return response.data;
}

class OrderService {
  // -----------------------
  // CART
  // -----------------------
  async AddToCart(customerId, productId, qty) {
    const product = await getProduct(productId);
    let cart = await Cart.findOne({ customerId});
    if (!cart) {
      cart = await Cart.create({
          customerId,
          items: [],
        });
    }
    const existingItem = cart.items.find( item =>
          item.productId === productId
      );
    if (existingItem) {
      existingItem.quantity += qty;
    } else {
      cart.items.push({
        productId,
        quantity: qty,
      });
    }
    await cart.save();
    return {
      data: cart,
    };
  }

  async RemoveFromCart( customerId, productId) {
    const cart = await Cart.findOne({ customerId});
    if (!cart) {
      throw new Error("Cart not found");
    }
    cart.items = cart.items.filter( item =>
          item.productId !== productId
      );
    await cart.save();
    return { data: cart};
  }

  async GetCart(customerId) {
    const cart = await Cart.findOne({ customerId });
    return { data: cart };
  }
  // -----------------------
  // ORDERS
  // -----------------------
  async PlaceOrder({ _id, txnNumber, token }) {

    const customer = await getCustomer(token);

    const cart = await Cart.findOne({
        customerId: _id
    });

    if (!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
    }

    const order = await Order.create({
        customerId: _id,
        txnNumber,
        items: cart.items,
    });

    cart.items = [];

    await cart.save();

    return {
        data: order
    };
}

  async GetOrders( customerId) {
    const orders = await Order.find({ customerId});
    return { data: orders};
  }
}

module.exports = OrderService;