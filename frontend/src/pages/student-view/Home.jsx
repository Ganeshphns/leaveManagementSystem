

// import { getMyLeaves } from "@/store/leave";
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// // import { getMyLeaves } from "../store/leaveSlice"; // adjust path
// // import GetMyLeaves from "./GeyMyLeaves";

// const Home = () => {
//   const dispatch = useDispatch();
//   const { leaves, isLoading, error } = useSelector((state) => state.leave);

//   useEffect(() => {
//     dispatch(getMyLeaves());

//     // auto refresh every 30 seconds
//     const interval = setInterval(() => {
//       dispatch(getMyLeaves());
//     }, 30000);

//     return () => clearInterval(interval);
//   }, [dispatch]);

//   // counts
//   const total = leaves.length;
//   const approved = leaves.filter((l) => l.status === "approved").length;
//   const rejected = leaves.filter((l) => l.status === "rejected").length;
//   const pending = leaves.filter((l) => l.status === "pending").length;

//   // date & time
//   const today = new Date().toLocaleString();

//   if (isLoading) {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-5xl p-8">
//         <h1 className="text-4xl font-extrabold text-gray-300 mb-10 text-center animate-pulse">
//           Loading Dashboard...
//         </h1>

//         {/* Skeleton Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {[1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className="p-6 bg-white rounded-2xl shadow-md animate-pulse"
//             >
//               <div className="h-6 w-24 bg-gray-200 rounded mb-4 mx-auto"></div>
//               <div className="h-12 w-16 bg-gray-300 rounded mx-auto"></div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


//   if (error) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <p className="text-xl font-semibold text-red-500">{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br ">
//       <div className="w-full max-w-5xl p-8">
//         <h1 className="text-4xl font-extrabold text-gray-800 mb-10 text-center">
//           Leave Dashboard
//         </h1>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {/* Total */}
//           <div className="p-6 bg-white/70 backdrop-blur-lg shadow-lg rounded-2xl text-center">
//             <h2 className="text-xl font-semibold text-gray-700">Total Leaves</h2>
//             <p className="text-4xl font-bold text-gray-900 mt-2">{total}</p>
//           </div>

//           {/* Approved */}
//           <div className="p-6 bg-green-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
//             <h2 className="text-xl font-semibold text-green-700">Approved</h2>
//             <p className="text-4xl font-bold text-green-800 mt-2">{approved}</p>
//           </div>

//           {/* Rejected */}
//           <div className="p-6 bg-red-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
//             <h2 className="text-xl font-semibold text-red-700">Rejected</h2>
//             <p className="text-4xl font-bold text-red-800 mt-2">{rejected}</p>
//           </div>

//           {/* Pending */}
//           <div className="p-6 bg-yellow-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
//             <h2 className="text-xl font-semibold text-yellow-700">Pending</h2>
//             <p className="text-4xl font-bold text-yellow-800 mt-2">{pending}</p>
//           </div>
//         </div>

//         {/* Date & Time */}
//         <p className="text-center mt-12 text-lg text-gray-600">
//           📅 Today: <span className="font-semibold">{today}</span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Home;


import { getMyLeaves } from "@/store/leave";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Home = () => {
  const dispatch = useDispatch();
  const { leaves, isLoading, error } = useSelector((state) => state.leave);

  // state for live date & time
  const [today, setToday] = useState(new Date().toLocaleString());

  useEffect(() => {
    dispatch(getMyLeaves());

    // auto refresh every 30 seconds
    const interval = setInterval(() => {
      dispatch(getMyLeaves());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch]);

  // live clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setToday(new Date().toLocaleString());
    }, 1000); // update every second

    return () => clearInterval(timer);
  }, []);

  // counts
  const total = leaves.length;
  const approved = leaves.filter((l) => l.status === "approved").length;
  const rejected = leaves.filter((l) => l.status === "rejected").length;
  const pending = leaves.filter((l) => l.status === "pending").length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-5xl p-8">
          <h1 className="text-4xl font-extrabold text-gray-300 mb-10 text-center animate-pulse">
            Loading Dashboard...
          </h1>

          {/* Skeleton Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-2xl shadow-md animate-pulse"
              >
                <div className="h-6 w-24 bg-gray-200 rounded mb-4 mx-auto"></div>
                <div className="h-12 w-16 bg-gray-300 rounded mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200">
      <div className="w-full max-w-5xl p-8">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-10 text-center">
          Leave Dashboard
        </h1>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Total */}
          <div className="p-6 bg-white/70 backdrop-blur-lg shadow-lg rounded-2xl text-center">
            <h2 className="text-xl font-semibold text-gray-700">Total Leaves</h2>
            <p className="text-4xl font-bold text-gray-900 mt-2">{total}</p>
          </div>

          {/* Approved */}
          <div className="p-6 bg-green-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
            <h2 className="text-xl font-semibold text-green-700">Approved</h2>
            <p className="text-4xl font-bold text-green-800 mt-2">{approved}</p>
          </div>

          {/* Rejected */}
          <div className="p-6 bg-red-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
            <h2 className="text-xl font-semibold text-red-700">Rejected</h2>
            <p className="text-4xl font-bold text-red-800 mt-2">{rejected}</p>
          </div>

          {/* Pending */}
          <div className="p-6 bg-yellow-100/80 backdrop-blur-lg shadow-lg rounded-2xl text-center">
            <h2 className="text-xl font-semibold text-yellow-700">Pending</h2>
            <p className="text-4xl font-bold text-yellow-800 mt-2">{pending}</p>
          </div>
        </div>

        {/* Date & Time */}
        <p className="text-center mt-12 text-lg text-gray-600">
          📅 Today: <span className="font-semibold">{today}</span>
        </p>
      </div>
    </div>
  );
};

export default Home;
