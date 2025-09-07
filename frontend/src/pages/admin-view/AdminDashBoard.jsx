// import { fetchLeavesByDepartmentAndDate } from "@/store/admin";
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// // import { fetchLeavesByDepartmenAndDate } from "@/store/admin"; // adjust path

// const AdminDashBoard = () => {
//   const dispatch = useDispatch();
//   const { leaves, loading, error } = useSelector((state) => state.adminLeaves);

//   // Live date & time
//   const [dateTime, setDateTime] = useState(new Date());
//   console.log("leaves from redux:", leaves);
  

//   useEffect(() => {
//     // Update date/time every second
//     const interval = setInterval(() => {
//       setDateTime(new Date());
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     // Get today's date in YYYY-MM-DD format
//     const today = new Date().toISOString().split("T")[0];

//     // Example: departmentId is fixed (you can make it dynamic)
//     dispatch(fetchLeavesByDepartmentAndDate({ departmentId: "CSE", date: today }));
//   }, [dispatch]);

//   // Count categories
//   const totalLeaves = leaves.length;
//   const approved = leaves.filter((l) => l.status === "approved").length;
//   const pending = leaves.filter((l) => l.status === "pending").length;
//   const rejected = leaves.filter((l) => l.status === "rejected").length;

//   return (
//     <div className="p-6">
//       {/* Live Date and Time */}
//       <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
//       <p className="mb-6">
//         📅 {dateTime.toLocaleDateString()} | ⏰ {dateTime.toLocaleTimeString()}
//       </p>

//       {/* Leave Stats */}
//       {loading ? (
//         <p>Loading leaves...</p>
//       ) : error ? (
//         <p className="text-red-500">Error: {error}</p>
//       ) : (
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <div className="bg-blue-100 p-4 rounded-lg shadow">
//             <h2 className="text-lg font-semibold">Total Leaves</h2>
//             <p className="text-2xl">{totalLeaves}</p>
//           </div>

//           <div className="bg-yellow-100 p-4 rounded-lg shadow">
//             <h2 className="text-lg font-semibold">Pending</h2>
//             <p className="text-2xl">{pending}</p>
//           </div>

//           <div className="bg-green-100 p-4 rounded-lg shadow">
//             <h2 className="text-lg font-semibold">Approved</h2>
//             <p className="text-2xl">{approved}</p>
//           </div>

//           <div className="bg-red-100 p-4 rounded-lg shadow">
//             <h2 className="text-lg font-semibold">Rejected</h2>
//             <p className="text-2xl">{rejected}</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashBoard;


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeavesByDepartmentAndDate } from "@/store/admin";

const AdminDashBoard = () => {
  const dispatch = useDispatch();
  const { leaves, loading, error } = useSelector((state) => state.adminLeaves);

  // Live date & time
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    dispatch(fetchLeavesByDepartmentAndDate({ departmentId: "CSE", date: today }));
  }, [dispatch]);

  // Count categories
  const totalLeaves = leaves.length;
  const approved = leaves.filter((l) => l.status === "approved").length;
  const pending = leaves.filter((l) => l.status === "pending").length;
  const rejected = leaves.filter((l) => l.status === "rejected").length;

  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
      <p className="mb-8 text-lg">
        📅 {dateTime.toLocaleDateString()} | ⏰ {dateTime.toLocaleTimeString()}
      </p>

      {/* Leave Stats */}
      {loading ? (
        <p>Loading leaves...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-blue-100 p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center h-48">
            <h2 className="text-2xl font-semibold">Total Leaves</h2>
            <p className="text-6xl font-bold mt-4">{totalLeaves}</p>
          </div>

          <div className="bg-yellow-100 p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center h-48">
            <h2 className="text-2xl font-semibold">Pending</h2>
            <p className="text-6xl font-bold mt-4">{pending}</p>
          </div>

          <div className="bg-green-100 p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center h-48">
            <h2 className="text-2xl font-semibold">Approved</h2>
            <p className="text-6xl font-bold mt-4">{approved}</p>
          </div>

          <div className="bg-red-100 p-10 rounded-2xl shadow-lg flex flex-col items-center justify-center h-48">
            <h2 className="text-2xl font-semibold">Rejected</h2>
            <p className="text-6xl font-bold mt-4">{rejected}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashBoard;
