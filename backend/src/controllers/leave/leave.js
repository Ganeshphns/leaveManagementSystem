import Leave from "../../models/Leave.js"; 

// ----------------------------
// ✅ 1. Apply for Leave
// ----------------------------
export const applyLeave = async (req, res) => {
  try {
    const { reason, fromDate, toDate } = req.body;

    if (!reason || !fromDate || !toDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (new Date(fromDate) > new Date(toDate)) {
      return res.status(400).json({ message: "From date cannot be after To date" });
    }

    const leave = new Leave({
      student: req.user.id,  // ✅ logged-in user ID from JWT middleware
      reason,
      fromDate,
      toDate,
    });

    console.log("Decoded user in req.user:", req.user);

    await leave.save();

    res.status(201).json({
      success: true,
      message: "Leave applied successfully",
      leave,
    });
  } catch (error) {
    console.error("Error applying leave:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ----------------------------
// ✅ 2. Get My Leaves
// ----------------------------
export const getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ student: req.user._id })
      .populate("approvedBy", "name email"); // show approver details

    res.status(200).json({
      success: true,
      count: leaves.length,
      leaves,
    });
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
