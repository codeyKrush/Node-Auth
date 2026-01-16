import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import { protect } from "./middlewares/auth.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/api/dashboard", protect, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user
  });
});

export default app;
