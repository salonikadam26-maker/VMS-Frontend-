import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/style.css";

const Dashboard = () => {
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      {/* <header className="dashboard-header">
        <div className="logo">Visitor Management</div>
        <div className="user-info">Welcome, User</div>
      </header> */}

      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <nav>
            <ul>
              <li>
                <Link to="/dashboard" className="active">
                  🏠 Home
                </Link>
              </li>
              <li>
                <Link to="/addvisitor">➕ Add Visitor</Link>
              </li>
              <li>
                <Link to="/managementvisitor">📊 Manage Visitors</Link>
              </li>
              <li>
                <Link to="/printreport">🖨️ Print Report</Link>
              </li>
              <li>
                <button onClick={handleLogout} className="logout-btn">
                  📂 Logout
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            This is the dashboard of Visitor Management System. Use the sidebar
            to navigate between modules.
          </p>

          <div className="dashboard-cards">
            <div className="card total-visitors">
              <h2>Total Visitors</h2>
              <p>120</p>
            </div>

            <div className="card checked-out">
              <h2>Checked Out</h2>
              <p>85</p>
            </div>

            <div className="card active-visitors">
              <h2>Active Visitors</h2>
              <p>35</p>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 Visitor Management System | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Dashboard;
