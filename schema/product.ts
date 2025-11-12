import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
  images: [{ type: String }], // URLs to uploads
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Product", productSchema);
