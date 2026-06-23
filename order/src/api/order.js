const express = require("express");

const router = express.Router();

const UserAuth = require("../middleware/auth");

const OrderService = require("../services/order-service");

const service = new OrderService();

router.put("/cart", UserAuth, async (req, res) => {
    try {
      const {productId, qty} = req.body;
      const { data } = await service.AddToCart( req.user._id, productId, qty);
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: err.message});
    }
  }
);

router.delete("/cart/:id", UserAuth, async (req, res) => {
    try {
      const { data } = await service.RemoveFromCart(req.user._id, req.params.id);
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: err.message});
    }
  }
);

router.get("/shopping/cart", UserAuth, async (req, res) => {
    try {
      const { data } = await service.GetCart( req.user._id );
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// router.post("/shopping/order", UserAuth, async (req, res) => {
//     try {
//       const { txnNumber } = req.body;
//       const { data } = await service.PlaceOrder({
//           _id: req.user._id,
//           txnNumber,
//         });
//       res.json(data);
//     } catch (err) {
//       res.status(400).json({ message: err.message });
//     }
//   }
// );

router.post("/shopping/order", UserAuth, async (req, res) => {
  try {

    const token = req.headers.authorization;

    const { data } = await service.PlaceOrder({
      _id: req.user._id,
      txnNumber: req.body.txnNumber,
      token
    });

    return res.status(200).json(data);

  } catch (err) {

    return res.status(400).json({
      message: err.message
    });

  }
});

router.get("/shopping/orders", UserAuth, async (req, res) => {
    try {
      const { data } = await service.GetOrders( req.user._id);
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

module.exports = router;