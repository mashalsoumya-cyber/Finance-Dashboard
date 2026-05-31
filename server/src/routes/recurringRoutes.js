import express from "express";
import { createRule, getRules, runRecurring } from "../controllers/recurringController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.use(protect);
router.route("/").get(getRules).post(createRule);
router.post("/run", runRecurring);
export default router;
