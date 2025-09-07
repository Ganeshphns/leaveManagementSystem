// // const bcrypt = require("bcryptjs");
// import bcrypt from "bcryptjs";
// // const jwt = require("jsonwebtoken");
// // const User = require("../../models/User");
// import jwt from "jsonwebtoken";
// import User from "../../models/User.js"; // adjust path

// //register user

// const registerUser = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       password,
//       role,
//       department,
//       year,
//       parentName,
//       parentNumber,
//     } = req.body;
//     // check if user already exist or not
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: "User already exists",
//       });
//     }
//     //2.create new user instance
//     const newUser = new User({
//       name,
//       email,
//       password,
//       role: role || "student", // default role is student
//       department,
//       year,
//       parentName,
//       parentNumber,
//     });

//     //3. Save user (password will be hashed automatically by pre-save hook)
//     await newUser.save();

//     // 4. Return success response without password
//     const { password: _, ...userData } = newUser.toObject();
//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       user: userData,
//     });
//   } catch (error) {
//     console.error("Error registering user:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };
// //login user

// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const checkUser = await User.findOne({ email });
//     if (!checkUser) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // Check password

//     const isPasswordValid = await bcrypt.compare(password, checkUser.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid password",
//       });
//     }

//     const token = jwt.sign(
//       {
//         id: checkUser._id,
//         role: checkUser.role,
//         email: checkUser.email,
//         username: checkUser.name,
//       },
//       process.env.JWT_SECRET,
//       {
//         expiresIn: "1d", // Token expiration time
//       }
//     );
//     res.cookie("token", token, { httpOnly: true, secure: false }).json({
//       success: true,
//       message: "Logged in successfully",
//       token,
//       user: {
//         email: checkUser.email,
//         role: checkUser.role,
//         id: checkUser._id,
//         userName: checkUser.name,
//       },
//     });
//   } catch (e) {
//     console.log(e);
//     res.status(500).json({
//       success: false,
//       message: "Some error occured",
//     });
//   }
// };
// //logout user
// const logoutUser = async (req, res) => {
//   res.clearCookie("token").json({
//     success: true,
//     message: "Logged out successfully!",
//   });
// };
// //auth middleware

// const authMiddleware = async (req, res, next) => {
//   const token = req.cookies.token;
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized access, please login first",
//     });
//   }

//   try {
//      const decoded = jwt.verify(token, "CLIENT_SECRET_KEY");
//     req.user = decoded;
//     next();
//   } catch (error) {
//     res.status(401).json({
//       success: false,
//       message: "Unauthorised user!",
//     });
//   }
// };

// // const authMiddleware = async (req, res, next) => {
// //   const authHeader = req.headers["authorization"];
// //   if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //     return res.status(401).json({
// //       success: false,
// //       message: "Unauthorized access, please login first",
// //     });
// //   }

// //   const token = authHeader.split(" ")[1]; // ✅ extract token

// //   try {
// //     const decoded = jwt.verify(token, "CLIENT_SECRET_KEY");
// //     req.user = decoded;
// //     next();
// //   } catch (error) {
// //     res.status(401).json({
// //       success: false,
// //       message: "Unauthorised user!",
// //     });
// //   }
// // };

// module.exports = { registerUser,loginUser, logoutUser, authMiddleware };

// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import User from "../../models/User.js"; // adjust path if needed

// // Register user
// const registerUser = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       password,
//       role,
//       department,
//       year,
//       parentName,
//       parentNumber,
//     } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: "User already exists",
//       });
//     }

//     const newUser = new User({
//       name,
//       email,
//       password,
//       role: role || "student",
//       department,
//       year,
//       parentName,
//       parentNumber,
//     });

//     await newUser.save();

//     const { password: _, ...userData } = newUser.toObject();
//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       user: userData,
//     });
//   } catch (error) {
//     console.error("Error registering user:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };

// // Login user
// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const checkUser = await User.findOne({ email });
//     if (!checkUser) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     const isPasswordValid = await bcrypt.compare(password, checkUser.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid password",
//       });
//     }

//     const token = jwt.sign(
//       {
//         id: checkUser._id,
//         role: checkUser.role,
//         email: checkUser.email,
//         username: checkUser.name,
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.cookie("token", token, { httpOnly: true, secure: false }).json({
//       success: true,
//       message: "Logged in successfully",
//       token,
//       user: {
//         email: checkUser.email,
//         role: checkUser.role,
//         id: checkUser._id,
//         userName: checkUser.name,
//       },
//     });
//   } catch (e) {
//     console.error("Error logging in:", e);
//     res.status(500).json({
//       success: false,
//       message: "Some error occurred",
//     });
//   }
// };

// // Logout user
// const logoutUser = async (req, res) => {
//   res.clearCookie("token").json({
//     success: true,
//     message: "Logged out successfully!",
//   });
// };

// // Auth middleware
// const authMiddleware = async (req, res, next) => {
//   const token = req.cookies.token;
//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized access, please login first",
//     });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (error) {
//     res.status(401).json({
//       success: false,
//       message: "Unauthorised user!",
//     });
//   }
// };

// // ✅ Use ESM export (NOT module.exports)
// export { registerUser, loginUser, logoutUser, authMiddleware };
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/User.js";

// Register user
const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      department,
      year,
      parentName,
      parentNumber,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const newUser = new User({
      name,
      email,
      password,
      role: role || "student",
      department,
      year,
      parentName,
      parentNumber,
    });

    await newUser.save();

    const { password: _, ...userData } = newUser.toObject();
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userData,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkUser = await User.findOne({ email });
    if (!checkUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, checkUser.password);
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: checkUser._id, // 👈 payload uses id
        role: checkUser.role,
        email: checkUser.email,
        username: checkUser.name,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        secure: process.env.NODE_ENV === "production",
      })
      .json({
        success: true,
        message: "Logged in successfully",
        token,
        user: {
          email: checkUser.email,
          role: checkUser.role,
          id: checkUser._id,
          userName: checkUser.name,
        },
      });
  } catch (e) {
    console.error("Error logging in:", e);
    res.status(500).json({
      success: false,
      message: "Some error occurred",
    });
  }
};

// Logout user
const logoutUser = async (req, res) => {
  res.clearCookie("token").json({
    success: true,
    message: "Logged out successfully!",
  });
};

// Auth middleware
const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access, please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Normalize so your controllers can always use req.user._id
    req.user = { _id: decoded.id, ...decoded };

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};

// ✅ ESM export
export { registerUser, loginUser, logoutUser, authMiddleware };
