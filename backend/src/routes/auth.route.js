import express from "express";

const router = express.Router();

router.get("/api/auth/signin", (req, res) => {
  res.status(200).json({ success: true, message: "signin endpoint" });
});

export default router;
