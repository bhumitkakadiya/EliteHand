import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/user/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Workers from "../pages/user/Workers";
import WorkerDetails from "../pages/user/WorkerDetails";
import Booking from "../pages/user/Booking";
import UserDashboard from "../pages/user/UserDashboard";

import WorkerDashboard from "../pages/worker/WorkerDashboard";
import WorkerProfile from "../pages/worker/Profile";

// Common
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/" element={<Home />} />
      <Route path="/workers" element={<Workers />} />
      <Route path="/worker/:id" element={<WorkerDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* USER PROTECTED */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/booking"
        element={
          <ProtectedRoute role="user">
            <Booking />
          </ProtectedRoute>
        }
      />

      {/* WORKER PROTECTED */}
      <Route
        path="/worker/dashboard"
        element={
          <ProtectedRoute role="worker">
            <WorkerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/worker/profile"
        element={
          <ProtectedRoute role="worker">
            <WorkerProfile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;