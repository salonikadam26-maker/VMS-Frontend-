import React, { useState } from "react";
import "../assets/css/style.css";
import { createVisitor } from "../services/visitorService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const AddVisitor = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: "",
    checkIn: "",
    checkOut: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

      const response = await createVisitor(payload);

      if (response.success) {
        // ✅ Success Toast
        toast.success("Visitor added successfully 🎉");

        // reset form
        setFormData({
          name: "",
          phone: "",
          purpose: "",
          checkIn: "",
          checkOut: "",
        });

        // ✅ Redirect after short delay (for toast visibility)
        setTimeout(() => {
          navigate("/managementvisitor");
        }, 1500);
      }
    } catch (error) {
      console.error(error);

      // ❌ Error Toast
      toast.error(error?.response?.data?.message || "Something went wrong");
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
          <h1>Add New Visitor</h1>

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
              Submit
            </button>
          </form>
        </section>
      </div>

      <footer>
        <p>&copy; 2026 Visitor Management System | All Rights Reserved</p>
      </footer>
    </>
  );
};

export default AddVisitor;
