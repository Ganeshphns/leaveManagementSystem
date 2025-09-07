import express from "express";
import { authMiddleware } from "../../controllers/auth/auth-controller.js";
import { applyLeave, getMyLeaves } from "../../controllers/leave/leave.js";

const router = express.Router();

// ✅ Apply leave
router.post("/apply", authMiddleware, applyLeave);

// ✅ Get my leaves (for logged-in user)
router.get("/my", authMiddleware, getMyLeaves);

export default router;
