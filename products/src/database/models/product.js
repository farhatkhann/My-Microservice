const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    desc: {
      type: String,
    },

    type: {
      type: String,
    },

    unit: {
      type: Number,
    },

    price: {
      type: Number,
    },

    available: {
      type: Boolean,
      default: true,
    },

    suplier: {
      type: String,
    },

    banner: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Product",
  ProductSchema
);