import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/style.css";
//import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  const Link = useNavigate();

  // 🔐 Logout Function
  const handleLogout = () => {
    // remove login data (example)
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    // redirect to login page
    navigate("/login");
  };

  return (
    <>
      {/* Header */}
      <header>
        <div className="logo">Visitor Management</div>
        <nav>
          <ul>
            <li>
              <Link to="/dashboard">Home</Link>
            </li>
            <li>
              <Link to="/aboutus">About Us</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Visitor Management System</h1>
        <p>Track, manage and secure visitor entries with ease.</p>
        <Link to="/login" className="btn">
          Get Started
        </Link>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-box">
          <h2>Quick Registration</h2>
          <p>Register visitors in seconds with simple forms.</p>
        </div>

        <div className="feature-box">
          <h2>Secure Access</h2>
          <p>Ensure only authorized visitors enter your premises.</p>
        </div>

        <div className="feature-box">
          <h2>Detailed Logs</h2>
          <p>Maintain complete records of all visitor activities.</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2026 Visitor Management System | All Rights Reserved</p>
      </footer>
    </>
  );
};

export default Home;
