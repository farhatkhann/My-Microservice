const Product = require("../database/models/Product");

class ProductService {

  async CreateProduct(productData) {

    const product = await Product.create(productData);

    return {
      data: product,
    };
  }

  async GetProducts() {

    const products = await Product.find();

    return {
      data: products,
    };
  }

  async GetProductsByCategory(type) {

    const products = await Product.find({
        type,
      });

    return {
      data: products,
    };
  }

  async GetProductDescription(id) {

    const product = await Product.findById(id);

    return {
      data: product,
    };
  }

  async GetSelectedProducts(ids) {

    const products = await Product.find({
        _id: {
          $in: ids,
        },
      });

    return {
      data: products,
    };
  }

}

module.exports = ProductService;