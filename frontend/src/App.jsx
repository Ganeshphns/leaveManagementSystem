import { Navigate, Route, Routes } from "react-router-dom";
import CheckAuth from "./components/common/check-auth";
import AuthLayout from "./components/auth/layout";
import AuthLogin from "./pages/student-view/login";
import AuthRegister from "./pages/student-view/register";
import AdminDashBoard from "./pages/admin-view/AdminDashBoard";
import Decison from "./pages/admin-view/Decison";
import Leaves from "./pages/admin-view/Leaves";
import AdminLayout from "./pages/admin-view/layout";
import StudentLayout from "./pages/student-view/layout";
import Home from "./pages/student-view/Home";
import ApplyLeave from "./pages/student-view/ApplyLeave";
import GetMyLeaves from "./pages/student-view/GeyMyLeaves";
import { useDispatch, useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { checkAuth } from "./store/auth-slice";

function App() {

const {isAuthenticated, user,isLoading,token}=useSelector((state)=>state.auth);
const dispatch = useDispatch();

 useEffect(() => {
    if (token) {
      dispatch(checkAuth(token));
    }
  }, [token, dispatch]);

  return (
    <div>
            <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" />} />

        <Route
          path="/auth"
          element={
            <CheckAuth >
              <AuthLayout />
            </CheckAuth>
          }
        >
          <Route path="login" element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>

        <Route path="/admin" element={ <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <AdminLayout />
            </CheckAuth>}>
          <Route path="dashboard" element={<AdminDashBoard />} />
          <Route path="decision" element={<Decison />} />
          <Route path="getLeaves" element={<Leaves />} />
        </Route>

        <Route
          path="/student"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <StudentLayout />
            </CheckAuth>
          }
        >
          <Route path="home" element={<Home />} />
          <Route path="Apply" element={<ApplyLeave />} />
          <Route path="myLeaves" element={<GetMyLeaves />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
