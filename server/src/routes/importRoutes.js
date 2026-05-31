import express from "express";
import multer from "multer";
import { importCsv, ocrStub } from "../controllers/importController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
const upload = multer({ dest: "uploads/" });
router.post("/csv", protect, upload.single("file"), importCsv);
router.post("/ocr", protect, upload.single("image"), ocrStub);
export default router;
