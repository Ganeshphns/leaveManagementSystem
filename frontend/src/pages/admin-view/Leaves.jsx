import { fetchApprovedLeaves } from "@/store/admin";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Leaves = () => {
  const dispatch = useDispatch();
  const { approvedLeaves, loading, error } = useSelector(
    (state) => state.adminLeaves
  );

  const { user } = useSelector((state) => state.auth);
 console.log("user from auth:", user);
   // Get teacher's department + id
   const departmentId = user?.department || "CSE"; 
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format

  // Fetch approved leaves on mount
  useEffect(() => {
    dispatch(fetchApprovedLeaves({ departmentId, date: today }));
  }, [dispatch, departmentId, today]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-500 mt-6">{error}</p>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Approved Leaves
      </h1>

      {approvedLeaves.length === 0 ? (
        <p className="text-gray-600 text-center">No approved leaves found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedLeaves.map((leave) => (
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
                <span className="inline-block px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                  APPROVED
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaves;
