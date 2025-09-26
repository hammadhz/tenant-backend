import mongoose from "mongoose";

const RestaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  themeColor: {
    type: String,
    default: "#FF7A59",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
const Restaurant = mongoose.model("Restaurant", RestaurantSchema);
export default Restaurant;
