import React, { useState } from "react";

const Visitors = () => {
  const [visitors, setVisitors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    purpose: "",
  });

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add visitor
  const addVisitor = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.purpose) {
      alert("Please fill all fields");
      return;
    }

    const newVisitor = {
      id: Date.now(),
      name: form.name,
      phone: form.phone,
      purpose: form.purpose,
      time: new Date().toLocaleString(),
    };

    setVisitors([...visitors, newVisitor]);

    // reset form
    setForm({ name: "", phone: "", purpose: "" });
  };

  // Delete visitor
  const deleteVisitor = (id) => {
    setVisitors(visitors.filter((v) => v.id !== id));
  };

  return (
    <div style={styles.container}>
      <h2>Visitor Management</h2>

      {/* Form */}
      <form onSubmit={addVisitor} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Visitor Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="purpose"
          placeholder="Purpose"
          value={form.purpose}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Add Visitor
        </button>
      </form>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Purpose</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {visitors.length === 0 ? (
            <tr>
              <td colSpan="5">No Visitors</td>
            </tr>
          ) : (
            visitors.map((v) => (
              <tr key={v.id}>
                <td>{v.name}</td>
                <td>{v.phone}</td>
                <td>{v.purpose}</td>
                <td>{v.time}</td>
                <td>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteVisitor(v.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

// Simple styling
const styles = {
  container: { padding: "20px", textAlign: "center" },
  form: { marginBottom: "20px" },
  input: {
    margin: "5px",
    padding: "8px",
    width: "200px",
  },
  button: {
    padding: "8px 15px",
    background: "green",
    color: "#fff",
    border: "none",
  },
  deleteBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
  },
  table: {
    margin: "auto",
    borderCollapse: "collapse",
    width: "80%",
  },
};

export default Visitors;
