const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  productId: String,
  quantity: Number,
});

const OrderSchema = new mongoose.Schema({
  customerId: String,

  txnNumber: String,

  items: [OrderItemSchema],

  status: {
    type: String,
    default: "Placed",
  },
});

module.exports = mongoose.model(
  "Order",
  OrderSchema
);