import React, { useState, useEffect } from "react";
import "../assets/css/style.css";
import {
  getVisitors,
  deleteVisitor,
  checkoutVisitor,
} from "../services/visitorService";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

const ManageVisitors = () => {
  const [visitors, setVisitors] = useState([]);
  const [visitorCount, setVisitorCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  // Fetch all visitors
  const fetchVisitors = async () => {
    try {
      const response = await getVisitors();

      if (response.data.success && Array.isArray(response.data.data)) {
        setVisitors(response.data.data);
        setVisitorCount(response.data.count || response.data.data.length);
      } else {
        setVisitors([]);
        setVisitorCount(0);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch visitors");
      setVisitors([]);
      setVisitorCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  // Delete visitor
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this visitor?"))
      return;

    try {
      const response = await deleteVisitor(id);

      if (response.data.success) {
        toast.success("Visitor deleted successfully");
        fetchVisitors(); // refresh
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete visitor");
    }
  };

  // Checkout visitor
  const handleCheckout = async (id) => {
    try {
      const response = await checkoutVisitor(id);

      if (response.data.success) {
        toast.success("Visitor checked out successfully");
        fetchVisitors(); // refresh
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to checkout visitor",
      );
    }
  };

  // Edit visitor
  const handleEdit = (visitor) => {
    navigate(`/editvisitor/${visitor._id}`);
  };

  // Filter visitors by search term
  const filteredVisitors = visitors.filter((visitor) => {
    const term = searchTerm.toLowerCase();
    const nameMatch = visitor.name.toLowerCase().includes(term);
    const phoneMatch = visitor.phone.toLowerCase().includes(term);
    const checkInDate = new Date(visitor.checkIn).toLocaleDateString();
    const dateMatch = checkInDate.includes(term);
    return nameMatch || phoneMatch || dateMatch;
  });

  return (
    <>
      <div className="container">
        <aside className="sidebar">
          <ul>
            <li>
              <Link to="/dashboard">🏠 Home</Link>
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
              <Link to="/">📂 Logout</Link>
            </li>
          </ul>
        </aside>

        <section className="data-section">
          <h1>All Visitors ({filteredVisitors.length})</h1>

          {/* Search Input */}
          <div className="search-box" style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              placeholder="Search by name, phone or date (MM/DD/YYYY)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: "8px", width: "100%", maxWidth: "400px" }}
            />
          </div>

          {loading ? (
            <p>Loading visitors...</p>
          ) : filteredVisitors.length === 0 ? (
            <p>No visitors found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Purpose</th>
                  <th>Check-In</th>
                  <th>Check-Out</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredVisitors.map((visitor) => (
                  <tr key={visitor._id}>
                    <td>{visitor.name}</td>
                    <td>{visitor.phone}</td>
                    <td>{visitor.purpose}</td>
                    <td>{new Date(visitor.checkIn).toLocaleString()}</td>
                    <td>
                      {visitor.checkOut
                        ? new Date(visitor.checkOut).toLocaleString()
                        : "—"}
                    </td>
                    <td>
                      <div className="action-cell">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(visitor)}
                        >
                          Edit
                        </button>

                        {!visitor.checkOut && (
                          <button
                            className="checkout-btn"
                            onClick={() => handleCheckout(visitor._id)}
                          >
                            Checkout
                          </button>
                        )}

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(visitor._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>

      <footer>
        <p>&copy; 2026 Visitor Management System</p>
      </footer>
    </>
  );
};

export default ManageVisitors;
