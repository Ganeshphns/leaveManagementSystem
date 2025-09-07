# 🚀 Leave Management System (LMS)

A full-stack **Leave Management System** built with the **MERN stack** (MongoDB, Express, React, Node.js).  
It allows employees to apply for leaves and admins to approve/reject them with department-wise tracking.

---

## ✨ Features

- 🔑 **Authentication & Authorization**
  - User registration and login
  - Secure password hashing with bcrypt
  - JWT-based authentication

- 📅 **Leave Management**
  - Students can apply for leaves
  - Track personal leave history
  - Department-wise leave listing

- 🛠️ **Admin Dashboard**
  - Approve or reject leave requests
  - View all leave requests by department/date
  - Manage users

- 🎨 **Frontend**
  - React + Vite + TailwindCSS
  - Responsive UI

- ⚙️ **Backend**
  - Node.js + Express
  - MongoDB with Mongoose
  - REST APIs with JWT security

---


Backend setup
cd backend
npm install

PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development

npm run dev

-----
cd frontend
npm install
npm run dev

npm run build


🌐 Deployment
https://leavemanagementsystem-ocxb.onrender.com/ 




