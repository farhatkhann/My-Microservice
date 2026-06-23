const mongoose = require("mongoose");

const AddressSchema = new mongoose.Schema({
  street: {
    type: String,
  },

  postalCode: {
    type: String,
  },

  city: {
    type: String,
  },

  country: {
    type: String,
  },
});

const CustomerSchema = new mongoose.Schema(
  {
    authId: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
    },

    addresses: [AddressSchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Customer",
  CustomerSchema
);