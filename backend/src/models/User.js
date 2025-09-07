// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");




// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     email: { 
//       type: String, 
//       required: true, 
//       unique: true 
//     },
//     password: { 
//       type: String, 
//       required: true 
//     },
//     role: { 
//       type: String, 
//       enum: ["student", "teacher"], 
//       default: "student" 
//     },
//     department: { 
//       type: String, 
//       required: true 
//     },
//     year: {
//       type: Number,
//       required: function() {
//         return this.role === "student";
//       }
//     },
//     parentName: {
//       type: String,
//       required: function() {
//         return this.role === "student";
//       }
//     },
//     parentNumber: {
//       type: String,
//       required: function() {
//         return this.role === "student";
//       },
//       validate: {
//         validator: function(v) {
//           return this.role === "student" ? /^[0-9]{10}$/.test(v) : true;
//         },
//         message: props => `${props.value} is not a valid phone number!`
//       }
//     },
//     createdAt: { 
//       type: Date, 
//       default: Date.now 
//     },
//   },
//   { timestamps: true }
// );

// // Hash password before saving
// userSchema.pre("save", async function(next) {
//   if (!this.isModified("password")) return next();

//   try {
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (error) {
//     next(error);
//   }
// });

// const User = mongoose.model("User", userSchema);
// module.exports = User;
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: { 
      type: String, 
      required: true, 
      unique: true,
      lowercase: true, // ✅ normalize email
      trim: true,
    },
    password: { 
      type: String, 
      required: true,
      minlength: 6, // ✅ extra validation
    },
    role: { 
      type: String, 
      enum: ["student", "teacher"], 
      default: "student",
    },
    department: { 
      type: String, 
      required: true,
    },
    year: {
      type: Number,
      required: function () {
        return this.role === "student";
      },
    },
    parentName: {
      type: String,
      required: function () {
        return this.role === "student";
      },
    },
    parentNumber: {
      type: String,
      required: function () {
        return this.role === "student";
      },
      validate: {
        validator: function (v) {
          return this.role === "student" ? /^[0-9]{10}$/.test(v) : true;
        },
        message: (props) => `${props.value} is not a valid phone number!`,
      },
    },
    createdAt: { 
      type: Date, 
      default: Date.now,
    },
  },
  { timestamps: true }
);

// ----------------------------
// ✅ Hash password before saving
// ----------------------------
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// ----------------------------
// ✅ Compare passwords (helper method)
// ----------------------------
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
