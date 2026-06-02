import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: String,
  title: String,
  price: Number,
  qty: Number,
  image: String,
});

const orderSchema = new mongoose.Schema({
  customerName: String,
  society: String,
  block: String,
  flat: String,
  contact: String,
  items: [orderItemSchema],
  total: Number,
  status: {
    type: String,
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
