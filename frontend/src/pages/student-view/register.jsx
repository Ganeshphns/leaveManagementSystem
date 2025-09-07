

import { registerUser } from "@/store/auth-slice";
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
    name: "",
    email: "",
    rollNo: "",
    password: "",
    role: "student",
    department: "",
    year: "",
    parentName: "",
    parentNumber: "",
  };
export default function AuthRegister() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted ✅", formData);
    // here you can call your signup API with formData
    dispatch(registerUser(formData)).then((data) =>{
       if (data?.payload?.success) {
        toast.success(data?.payload?.message || "Registration successful!");
        navigate("/auth/login");
      } else {
        toast.error(data?.payload?.message || "Registration failed");
      }

    })

  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-3xl font-extrabold text-center text-gray-800">
        Create Account
      </h2>
      <p className="text-gray-500 text-center mt-2 mb-6">
        Join us today. It takes only a few steps
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="flex items-center border rounded-lg px-3 py-2">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full ml-2 outline-none text-gray-800 placeholder-gray-400"
            required
          />
        </div>
       
       

        {/* Email */}
        <div className="flex items-center border rounded-lg px-3 py-2">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full ml-2 outline-none text-gray-800 placeholder-gray-400"
            required
          />
        </div>
        

        {/* Password */}
        <div className="flex items-center border rounded-lg px-3 py-2">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full ml-2 outline-none text-gray-800 placeholder-gray-400"
            required
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Role
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-gray-800"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>

        {/* Department */}
        <div>
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg text-gray-800"
            required
          />
        </div>

        {/* Student-only fields */}
        {formData.role === "student" && (
          <>
           <input
              type="text"
              name="rollNo"
              placeholder="rollNo "
              value={formData.rollNo}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-800"
              required
            />

          
            <input
              type="text"
              name="year"
              placeholder="Year (e.g., 3rd)"
              value={formData.year}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-800"
              required
            />

            <input
              type="text"
              name="parentName"
              placeholder="Parent Name"
              value={formData.parentName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-800"
              required
            />
           

            <input
              type="text"
              name="parentNumber"
              placeholder="Parent Number"
              value={formData.parentNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg text-gray-800"
              required
            />
          </>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
