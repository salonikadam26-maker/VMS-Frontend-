import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import "./assets/css/style.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Aboutus from "./pages/Aboutus";
import Addvisitor from "./pages/Addvisitor";
import Login from "./pages/Login";
import Visitors from "./pages/Visitors";
import Managementvisitor from "./pages/Mangementvisitor";
import Printreport from "./pages/Printreport";
import Logout from "./pages/Logout";
import EditVisitor from "./pages/EditVisitor";

/* ================= MAIN LAYOUT ================= */
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <div className="app-content">
        <Outlet /> {/* 🔥 renders child routes */}
      </div>
      <Footer />
    </>
  );
};

/* ================= APP ================= */
function App() {
  return (
    <>
      {/* Toast */}
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* 🔐 Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* 🏠 Main Layout Wrapper */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/addvisitor" element={<Addvisitor />} />
          <Route path="/visitors" element={<Visitors />} />
          <Route path="/managementvisitor" element={<Managementvisitor />} />
          <Route path="/printreport" element={<Printreport />} />
          <Route path="/editvisitor/:id" element={<EditVisitor />} />
          <Route path="/logout" element={<Logout />} />
        </Route>

        {/* 🔄 Default Redirect */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </>
  );
}

export default App;
