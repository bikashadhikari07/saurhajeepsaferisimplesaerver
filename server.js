// import express from "express";
// const mongoose = require("mongoose");
// import cors from "cors";
// import dotenv from "dotenv";
// import ordersRoute from "./routes/orders";
// dotenv.config();

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// app.use(ordersRoute);

// app.listen(PORT, () => {
//   console.log(`🚀 Order server running at http://localhost:${PORT}`);
// });

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import rateLimit from "express-rate-limit";
import connectDB from "./config/database.js";

//Load Routes
import authRoutes from "./routes/auth.js";

import orderRoutes from "./routes/orders.js";

// Load environment variables
dotenv.config();

// Connect to DB
connectDB();

// Initialize app
const app = express();

// Middlewares
app.use(cors());
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
});
app.use(limiter);

app.use("/api/auth", authRoutes);

// app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

//app.use("/api/business", businessRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("✅ Suarha jeep safari is running...");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(` sauraha jeep safari Server running on port ${PORT}`)
);
