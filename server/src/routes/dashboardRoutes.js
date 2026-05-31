import express from "express";
import { summary } from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/summary", protect, summary);
export default router;
