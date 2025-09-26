import express from "express";
const restaurantRoutes = express.Router();
import RestaurantController from "../controllers/RestaurantController.js";

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn.call(RestaurantController, req, res, next)).catch(next);

restaurantRoutes.post("/", asyncHandler(RestaurantController.createRestaurant));

// List all restaurants
restaurantRoutes.get("/", asyncHandler(RestaurantController.listRestaurants));

// Get restaurant by slug
restaurantRoutes.get(
  "/:slug",
  asyncHandler(RestaurantController.getRestaurant)
);

export default restaurantRoutes;
