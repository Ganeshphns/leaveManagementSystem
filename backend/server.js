import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";


import authRouter from "./src/routes/auth/auth-routes.js";
import leaveRouter from "./src/routes/leave/leave-routes.js";
import adminRouter from "./src/routes/admin/admin-routes.js";

// ✅ Load environment variables
dotenv.config();

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.error("MongoDB connection error:", error));

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// ✅ Middlewares
app.use(cookieParser());
app.use(express.json());

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST", "PUT",  "PATCH","DELETE"],
//     allowedHeaders: [
//       "Content-Type",
//       "Authorization",
//       "Cache-Control",
//       "Expires",
//       "Pragma",
//     ],
//     credentials: true,
//   })
// );

app.use(cors({ origin: "*", credentials: true }));



 app.use("/api/auth", authRouter);
app.use("/api/leave", leaveRouter);

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});
 app.use("/api/admin", adminRouter);

// if (process.env.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../frontend/dist")));

//   app.get("/*", (req, res) => {
//     res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
//   });
// }                        

// if (process.env.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "..", "frontend", "dist")));

//   app.get("*", (req, res) => {
//     res.sendFile(path.join(__dirname, "..", "frontend", "dist", "index.html"));
//   });
// }

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // SPA routing
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}



// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at port ${PORT}`);
});
