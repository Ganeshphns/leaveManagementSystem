// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// const initialState =
//   {
//     reason: "",
//     fromDate: "",
//     toDate: "",
//   };


// const ApplyLeave = () => {
//   const [formData, setFormData] = useState(initialState);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(
//         "http://localhost:5001/api/leaves/apply", // 👈 your backend endpoint
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`, // 👈 pass token
//           },
//         }
//       );
//       toast.success(res.data.message);
//       setFormData({ reason: "", fromDate: "", toDate: "" });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Something went wrong");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-100 via-white to-green-100">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6 space-y-4"
//       >
//         <h2 className="text-2xl font-bold text-center text-green-700">
//           Apply for Leave
//         </h2>

//         <div>
//           <label className="block text-gray-600 font-medium mb-1">
//             Reason
//           </label>
//           <textarea
//             name="reason"
//             value={formData.reason}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
//             placeholder="Enter reason"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-gray-600 font-medium mb-1">
//             From Date
//           </label>
//           <input
//             type="date"
//             name="fromDate"
//             value={formData.fromDate}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-gray-600 font-medium mb-1">
//             To Date
//           </label>
//           <input
//             type="date"
//             name="toDate"
//             value={formData.toDate}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
//         >
//           Submit Application
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ApplyLeave;
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";
import { applyLeave, resetLeaveState } from "@/store/leave";

const initialState = {
  reason: "",
  fromDate: "",
  toDate: "",
};

const ApplyLeave = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();

  // ✅ Get state from Redux
  const { isLoading, error, success } = useSelector((state) => state.leave);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(applyLeave(formData));
  };

  // ✅ Side effects for toast notifications
  useEffect(() => {
    if (success) {
      toast.success("Leave applied successfully ✅");
      setFormData(initialState);
      dispatch(resetLeaveState());
    }
    if (error) {
      toast.error(error);
      dispatch(resetLeaveState());
    }
  }, [success, error, dispatch]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-green-700">
          Apply for Leave
        </h2>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            Reason
          </label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
            placeholder="Enter reason"
            required
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            From Date
          </label>
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            To Date
          </label>
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
        >
          {isLoading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default ApplyLeave;
