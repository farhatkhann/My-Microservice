const Customer = require("../database/models/Customer");

class CustomerService {

  async CreateCustomer(data) {

    const customer = await Customer.create(data);

    return {
      data: customer,
    };
  }

  async GetProfile({ _id }) {

    const customer = await Customer.findOne({
        authId: _id,
      });

    if (!customer) {
      throw new Error(
        "Customer not found"
      );
    }

    return {
      data: customer,
    };
  }

  async AddNewAddress(id, address) {

    const customer = await Customer.findOne({
        authId: id,
      });

    if (!customer) {
      throw new Error(
        "Customer not found"
      );
    }

    customer.addresses.push(address);

    await customer.save();

    return {
      data: customer,
    };
  }

  async GetShopingDetails(id) {

    const customer = await Customer.findOne({
        authId: id,
      });

    return {
      data: {
        customer,
        orders: [],
        cart: [],
      },
    };
  }

  async GetWishList(id) {

    return {
      data: {
        customerId: id,
        wishlist: [],
      },
    };
  }
}

module.exports = CustomerService; 