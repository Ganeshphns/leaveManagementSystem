import { fetchLeavesByDepartmentAndDate, updateLeaveStatus } from "@/store/admin";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Decision = () => {
  const dispatch = useDispatch();

  // Leaves slice
  const { leaves, loading, error } = useSelector((state) => state.adminLeaves);

  // Auth slice (logged-in teacher/student)
  const { user } = useSelector((state) => state.auth);
console.log("user from auth:", user);
  // Get teacher's department + id
  const departmentId = user?.department || "CSE";  // fallback empty string
 // e.g. "CSE"
  const teacherId = user?.id; 
  console.log(teacherId);
  
  // teacher's ObjectId from DB

  // Format today's date (YYYY-MM-DD)
  const today = new Date().toISOString().split("T")[0];

  // Fetch department leaves only when department exists
  useEffect(() => {
    if (departmentId) {
      dispatch(fetchLeavesByDepartmentAndDate({ departmentId, date: today }));
    }
  }, [dispatch, departmentId, today]);

  // Handle Approve/Reject
  const handleDecision = (leaveId, status) => {
    console.log("clicked");
    console.log({ leaveId, status, teacherId });
    
    
    // if (!teacherId) return; // safety check
    dispatch(updateLeaveStatus({ leaveId, status, teacherId }));
  };

  // Loading spinner
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Error display
  if (error) {
    return <p className="text-center text-red-500 mt-6">{error}</p>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Department Leave Requests
      </h1>

      {leaves.length === 0 ? (
        <p className="text-gray-600 text-center">No leave requests found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaves.map((leave) => (
            <div
              key={leave._id}
              className="bg-white shadow-lg rounded-2xl p-6 border hover:shadow-xl transition"
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {leave.student?.name}
              </h2>
              <p className="text-gray-600 text-sm">{leave.student?.email}</p>
              <p className="text-gray-500 text-sm">
                Department: {leave.student?.department}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                From: {new Date(leave.fromDate).toLocaleDateString()} <br />
                To: {new Date(leave.toDate).toLocaleDateString()}
              </p>

              <div className="mt-3">
                <span
                  className={`inline-block px-3 py-1 text-sm rounded-full ${
                    leave.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : leave.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {leave.status.toUpperCase()}
                </span>
              </div>

              <div className="mt-4 flex space-x-3">
                <button
                  onClick={() => handleDecision(leave._id, "approved")}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition"
                >
                  Approve
                </button>
                <button
                  onClick={() => handleDecision(leave._id, "rejected")}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Decision;
