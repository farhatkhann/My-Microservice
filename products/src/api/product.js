const express = require("express");

const router = express.Router();

const ProductService = require(
  "../services/product-service"
);

const service =
  new ProductService();

router.post(
  "/product/create",
  async (req, res) => {

    try {

      const {
        name,
        desc,
        type,
        unit,
        price,
        available,
        suplier,
        banner,
      } = req.body;

      const { data } =
        await service.CreateProduct({
          name,
          desc,
          type,
          unit,
          price,
          available,
          suplier,
          banner,
        });

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

router.get(
  "/",
  async (req, res) => {

    try {

      const { data } =
        await service.GetProducts();

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

router.get(
  "/category/:type",
  async (req, res) => {

    try {

      const type =
        req.params.type;

      const { data } =
        await service.GetProductsByCategory(
          type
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
  "/:id",
  async (req, res) => {

    try {

      const id =
        req.params.id;

      const { data } =
        await service.GetProductDescription(
          id
        );

      res.json(data);

    } catch (err) {

      res.status(400).json({
        message: err.message,
      });

    }

  }
);

router.post(
  "/ids",
  async (req, res) => {

    try {

      const { ids } =
        req.body;

      const { data } =
        await service.GetSelectedProducts(
          ids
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