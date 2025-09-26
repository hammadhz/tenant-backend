// src/models/MenuItem.js
import mongoose from "mongoose";

const MenuItemSchema = new mongoose.Schema({
  tenant: { type: String, required: true }, // subdomain
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.MenuItem ||
  mongoose.model("MenuItem", MenuItemSchema);
