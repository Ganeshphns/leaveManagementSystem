import express from "express";
import { getApprovedLeavesByDate, getLeavesByDepartmentAndDate, updateLeaveStatus } from "../../controllers/admin/admin-controller.js";


const router = express.Router();

// Get leaves of a department for a day
router.get("/department-leaves", getLeavesByDepartmentAndDate);

// Approve or reject a leave
// router.patch("/update/:leaveId", updateLeaveStatus);
router.patch("/update/:leaveId", (req,res,next) => {
  console.log("Route hit:", req.params.leaveId, req.body);
  next();
}, updateLeaveStatus);

// Get all approved leaves for a department on a day
router.get("/approved-leaves", getApprovedLeavesByDate);

export default router;
