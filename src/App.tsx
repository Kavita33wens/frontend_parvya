
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";

import type { ReactNode } from "react";

import Navbar from "./components/Navbar";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";

import VendorDashboard from "./components/VendorDashboard";
import CitizenDashboard from "./components/CitizenDashboard";


function BlankPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-[#faf9f5]">
      <div className="flex min-h-[80vh] items-center justify-center">
        <h1 className="text-3xl font-bold text-[#526b57]">
          {title} Page
        </h1>
      </div>
    </div>
  );
}


// Protected Route
function RoleRoute({
  allowedType,
  children
}: {
  allowedType: string;
  children: ReactNode;
}) {
  const token = localStorage.getItem("Token");
  const userType = localStorage.getItem("UserType");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (userType !== allowedType) {
    if (userType === "Vendor") {
      return <Navigate to="/VendorDashboard" replace />;
    }

    if (userType === "Citizen") {
      return <Navigate to="/CitizenDashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}


// Main App Layout
function AppContent() {
  const location = useLocation();

  const isCitizenDashboard =
    location.pathname === "/CitizenDashboard";

  return (
    <>
      {/* Hide global Navbar on Citizen Dashboard */}
      {!isCitizenDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/VendorDashboard"
          element={
            <RoleRoute allowedType="Vendor">
              <VendorDashboard />
            </RoleRoute>
          }
        />

        <Route
          path="/CitizenDashboard"
          element={
            <RoleRoute allowedType="Citizen">
              <CitizenDashboard />
            </RoleRoute>
          }
        />

        <Route
          path="/events"
          element={<BlankPage title="Events" />}
        />

        <Route
          path="/services"
          element={<BlankPage title="Services" />}
        />

        <Route
          path="/about"
          element={<BlankPage title="About Us" />}
        />

        <Route
          path="/contact"
          element={<BlankPage title="Contact" />}
        />
      </Routes>
    </>
  );
}


function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
