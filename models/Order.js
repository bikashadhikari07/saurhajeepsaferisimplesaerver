// // models/Order.js

// const mongoose = require("mongoose");

// const OrderSchema = new mongoose.Schema({
//   customer: {
//     firstName: { type: String, required: true },
//     lastName: { type: String, required: true },
//     email: { type: String, required: true },
//     phone: { type: String, required: true },
//     specialRequests: { type: String },
//   },
//   packages: {
//     activities: [
//       {
//         type: { type: String },
//         name: String,
//       },
//     ],
//     accommodation: {
//       type: String,
//       name: String,
//       nights: Number,
//     },
//     persons: Number,
//     date: String,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// module.exports = mongoose.model("Order", OrderSchema);

// models/Order.js
import mongoose from "mongoose";
const OrderSchema = new mongoose.Schema({
  customer: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    specialRequests: { type: String },
  },
  packages: {
    activities: [
      {
        type: { type: String },
        name: String,
      },
    ],
    accommodation: {
      type: {
        type: String,
      },
      name: String,
      nights: Number,
    },
    persons: Number,
    date: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", OrderSchema);
