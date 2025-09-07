



// import React from "react";
// import { Outlet } from "react-router-dom";
// import sign from "../../assets/sign.png";
// import bvc from "../../assets/bvc.jpeg";

// const AuthLayout = () => {
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="flex w-full max-w-5xl shadow-lg rounded-xl overflow-hidden">
//         {/* Left side illustration */}
//         <div className="w-1/2 flex justify-center items-center bg-white">
//           <img
//             src={sign}
//             alt="Illustration"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Right side auth box */}
//         <div className="w-1/2 flex flex-col justify-center items-center bg-white p-8">
//           {/* Logo */}
//           <div className="flex justify-center mb-4">
//             <img
//               src={bvc} // replace with your actual logo
//               alt="BVC Logo"
//               className="h-12"
//             />
//           </div>

//           <h2 className="text-center text-xl font-semibold text-gray-800 mb-6">
//             LOGIN
//           </h2>

//           {/* Nested Routes (login/register forms) */}
//           <div className="w-full max-w-sm">
//             <Outlet />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthLayout;


import React from "react";
import { Outlet } from "react-router-dom";
import sign from "../../assets/sign.png";
import bvc from "../../assets/bvc.jpeg";

const AuthLayout = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl shadow-lg rounded-xl overflow-hidden bg-white">
        
        {/* Left side illustration (hidden on mobile) */}
        <div className="hidden lg:flex w-1/2 justify-center items-center bg-gray-100">
          <img
            src={sign}
            alt="Illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right side auth box */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-10">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src={bvc}
              alt="BVC Logo"
              className="h-12"
            />
          </div>

          <h2 className="text-center text-xl font-semibold text-gray-800 mb-6">
            LOGIN
          </h2>

          {/* Nested Routes (login/register forms) */}
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
