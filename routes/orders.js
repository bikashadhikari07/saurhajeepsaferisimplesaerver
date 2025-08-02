// const express = require("express");
// const Order = require("./models/Order");
// import { protect, isAdmin } from "../middleware/auth.js";
// const router = express.Router();

// router.post("/api/orders", async (req, res) => {
//   try {
//     const { customer, packages, createdAt } = req.body;

//     const newOrder = new Order({
//       customer,
//       packages,
//       createdAt: createdAt || Date.now(),
//     });

//     const savedOrder = await newOrder.save();

//     console.log("✅ New Order saved:", savedOrder);

//     res.status(201).json({
//       success: true,
//       message: "Order received and saved!",
//       orderId: savedOrder._id,
//     });
//   } catch (error) {
//     console.error("❌ Error saving order:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// router.get("/api/orders", isAdmin, async (req, res) => {
//   try {
//     const orders = await Order.find().sort({ createdAt: -1 });
//     res.json(orders);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;

// routes/orderRoutes.js
import express from "express";
import Order from "../models/Order.js";
import { protect, isAdmin } from "../middleware/auth.js";

const router = express.Router();

// router.post("/", async (req, res) => {
//   try {
//     const { customer, packages } = req.body;

//     const newOrder = new Order({
//       customer,
//       packages,
//       createdAt: Date.now(), // always set on server side
//     });

//     const savedOrder = await newOrder.save();

//     console.log("✅ New Order saved:", savedOrder);

//     res.status(201).json({
//       success: true,
//       message: "Order received and saved!",
//       orderId: savedOrder._id,
//     });
//   } catch (error) {
//     console.error("❌ Error saving order:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

router.post("/", async (req, res) => {
  try {
    const { customer, packages } = req.body;
    console.log("Received order data:", req.body);

    const newOrder = new Order({
      customer,
      packages,
      createdAt: Date.now(),
    });

    const savedOrder = await newOrder.save();

    console.log("✅ New Order saved:", savedOrder);

    res.status(201).json({
      success: true,
      message: "Order received and saved!",
      orderId: savedOrder._id,
    });
  } catch (error) {
    console.error("❌ Error saving order:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
