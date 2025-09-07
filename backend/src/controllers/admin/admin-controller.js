import Leave from "../../models/Leave.js";

// 1. Get all leaves of a department for a specific day
export const getLeavesByDepartmentAndDate = async (req, res) => {
  try {
    const { departmentId, date } = req.query;

    if (!departmentId || !date) {
      return res.status(400).json({ message: "Department and date are required" });
    }

    // Normalize departmentId (since it's stored as a string in User model)
    const department = departmentId.trim();

    // Build start and end of day
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    // Find leaves overlapping that date
    const leaves = await Leave.find({
      fromDate: { $lte: endOfDay },
      toDate: { $gte: startOfDay },
    }).populate({
      path: "student",
      match: { department }, // department is a string in User
      select: "name department role",
    });

    // Remove leaves where student didn't match department
    const filteredLeaves = leaves.filter(leave => leave.student !== null);

    res.status(200).json(filteredLeaves);
  } catch (error) {
    console.error("Error in getLeavesByDepartmentAndDate:", error);
    res.status(500).json({ message: error.message });
  }
};

// 2. Approve or reject leave updateLeaveStatus
export const updateLeaveStatus = async (req, res) => {
  try {
    console.log("updateLeaveStatus called");
    
    const { leaveId } = req.params;
    const { status, teacherId } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const leave = await Leave.findByIdAndUpdate(
      leaveId,
      { status, approvedBy: teacherId },
      { new: true }
    ).populate("student", "name department");

    if (!leave) return res.status(404).json({ message: "Leave not found" });

    res.status(200).json(leave);
  } catch (error) {
    console.error("Error in updateLeaveStatus:", error);
    res.status(500).json({ message: error.message });
  }
};

// 3. Get all approved leaves for a department on a specific day
export const getApprovedLeavesByDate = async (req, res) => {
  try {
    const { departmentId, date } = req.query;

    if (!departmentId || !date) {
      return res.status(400).json({ message: "Department and date are required" });
    }

    const department = departmentId.trim();

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const leaves = await Leave.find({
      status: "approved",
      fromDate: { $lte: endOfDay },
      toDate: { $gte: startOfDay },
    }).populate({
      path: "student",
      match: { department },
      select: "name department",
    });

    const approvedLeaves = leaves.filter(leave => leave.student !== null);

    res.status(200).json(approvedLeaves);
  } catch (error) {
    console.error("Error in getApprovedLeavesByDate:", error);
    res.status(500).json({ message: error.message });
  }
};
