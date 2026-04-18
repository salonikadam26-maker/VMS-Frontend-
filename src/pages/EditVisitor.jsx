import React, { useEffect, useState } from "react";
import "../assets/css/style.css";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getVisitorById, updateVisitor } from "../services/visitorService";
import { toast } from "react-toastify";

const EditVisitor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: "",
    checkIn: "",
    checkOut: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVisitor();
  }, []);

  // Fetch visitor data
  const fetchVisitor = async () => {
    try {
      const res = await getVisitorById(id);

      if (res.data.success) {
        const data = res.data.data;

        setFormData({
          name: data.name || "",
          phone: data.phone || "",
          purpose: data.purpose || "",
          checkIn: data.checkIn
            ? new Date(data.checkIn).toISOString().slice(0, 16)
            : "",
          checkOut: data.checkOut
            ? new Date(data.checkOut).toISOString().slice(0, 16)
            : "",
        });
      }
    } catch (err) {
      toast.error("Failed to load visitor");
    } finally {
      setLoading(false);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        purpose: formData.purpose,
        checkIn: formData.checkIn || undefined,
        checkOut: formData.checkOut || undefined,
      };

      const res = await updateVisitor(id, payload);

      if (res.data.success) {
        toast.success("Visitor updated successfully 🎉");

        setTimeout(() => {
          navigate("/managementvisitor");
        }, 1500);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    }
  };

  return (
    <>
      {/* <header>
        <div className="logo">Visitor Management</div>
        <div className="user-info">Welcome, Admin</div>
      </header> */}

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

        <section className="form-section">
          <h1>Edit Visitor</h1>

          {loading ? (
            <p>Loading visitor...</p>
          ) : (
            <form onSubmit={handleSubmit} className="visitor-form">
              <label>Visitor Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Mobile Number:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />

              <label>Purpose of Visit:</label>
              <input
                type="text"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                required
              />

              <label>Check-In Time:</label>
              <input
                type="datetime-local"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
              />

              <label>Check-out Time:</label>
              <input
                type="datetime-local"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
              />

              <button type="submit" className="btn">
                Update Visitor
              </button>
            </form>
          )}
        </section>
      </div>

      <footer>
        <p>&copy; 2026 Visitor Management System | All Rights Reserved</p>
      </footer>
    </>
  );
};

export default EditVisitor;
