import express from "express";
const menuRoutes = express.Router();
import MenuControllers from "../controllers/MenuControllers.js";

menuRoutes.get("/", MenuControllers.getMenu);
menuRoutes.get("/", MenuControllers.createMenuItem);

export default menuRoutes;
