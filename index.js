import express from "express";
const PORT = 4000;
import connectDB from "./config/connectDB.js";
import cors from "cors";
import restaurantRoutes from "./routes/restaurantRoutes.js";

connectDB();
const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:3001", credentials: true }));

app.use("/api/restaurants", restaurantRoutes);

app.listen(PORT, () => {
  console.log("Running app on port:", PORT);
});
