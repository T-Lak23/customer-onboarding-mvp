import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import RedirectedRoute from "./components/auth/RedirectedRoute";
import Dashboard from "./pages/Dashboard";
import { useBrokerStore } from "./store/useBrokerStore";
import { useEffect } from "react";
import Loader from "./components/common/Loader";
import Register from "./pages/Register";
import Verification from "./pages/Verification";
import EmailVerification from "./pages/EmailVerification";
import NavDashLayout from "./components/layout/NavDashLayout";
import AddNewCustomer from "./pages/AddNewCustomer";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Role from "./components/auth/Role";

const App = () => {
  const { isCheckingAuth, checkAuth, authUser } = useBrokerStore();

  useEffect(() => {
    checkAuth();
  }, [isCheckingAuth]);

  if (isCheckingAuth) return <Loader />;

  return (
    <div>
      <Routes>
        <Route element={<RedirectedRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route
          path="/verification"
          element={
            authUser && authUser.isverified ? (
              <Navigate to={"/dashboard"} />
            ) : (
              <Verification />
            )
          }
        />
        <Route
          path="/verify-email/:id"
          element={
            authUser && authUser.isverified ? (
              <Navigate to={"/dashboard"} />
            ) : (
              <EmailVerification />
            )
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <NavDashLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-customer" element={<AddNewCustomer />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Role allowedRoles={["admin"]} userRole={authUser?.role}>
                <AdminPanel />
              </Role>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to={authUser ? "/dashboard" : "/login"} />}
        />
      </Routes>
    </div>
  );
};

export default App;
