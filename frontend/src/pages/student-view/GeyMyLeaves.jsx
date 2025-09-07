import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react"; // spinner icon
import { getMyLeaves } from "@/store/leave";

const GetMyLeaves = () => {
  const dispatch = useDispatch();
  const { leaves, isLoading, error } = useSelector((state) => state.leave);

  useEffect(() => {
    dispatch(getMyLeaves());

  }, [dispatch]);

  if (isLoading) {
  return (
    <div className="min-h-screen flex items-start justify-center bg-gray-50">
      <div className="w-full max-w-6xl p-8">
        <h1 className="text-3xl font-bold text-gray-300 mb-8 animate-pulse">
          Loading Leave Applications...
        </h1>

        {/* Skeleton Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow-md animate-pulse space-y-4"
            >
              {/* Reason */}
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
              {/* From Date */}
              <div className="h-4 w-40 bg-gray-200 rounded"></div>
              {/* To Date */}
              <div className="h-4 w-40 bg-gray-200 rounded"></div>
              {/* Status Badge */}
              <div className="h-6 w-20 bg-gray-300 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        My Leave Applications
      </h2>

      {/* Loading state */}
      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="animate-spin h-6 w-6 text-blue-600" />
          <span className="ml-2 text-blue-600">Loading...</span>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded-md">
          {error}
        </div>
      )}

      {/* Leaves list */}
      {!isLoading && leaves.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {leaves.map((leave) => (
            <div
              key={leave._id}
              className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white"
            >
              <p className="text-gray-700">
                <span className="font-semibold">Reason:</span> {leave.reason}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">From:</span>{" "}
                {new Date(leave.fromDate).toLocaleDateString()}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">To:</span>{" "}
               {new Date(leave.toDate).toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
})}
              </p>
              <p
                className={`mt-2 inline-block px-3 py-1 text-sm rounded-full ${
                  leave.status === "approved"
                    ? "bg-green-100 text-green-700"
                    : leave.status === "rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {leave.status.toUpperCase()}
              </p>
            </div>
          ))}
        </div>
      ) : (
        !isLoading &&
        !error && (
          <p className="text-gray-600 italic">No leaves applied yet.</p>
        )
      )}
    </div>
  );
};

export default GetMyLeaves;
