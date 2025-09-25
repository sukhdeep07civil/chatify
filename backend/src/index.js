import express from "express";
import dotenv from "dotenv";
import authRoutes from "../src/routes/auth.route.js";

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express();
app.use(authRoutes);

app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
