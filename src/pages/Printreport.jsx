import React, { useEffect, useRef, useState } from "react";
import "../assets/css/style.css";
import { getVisitors } from "../services/visitorService";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const PrintReport = () => {
  const printRef = useRef();
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch visitors
  const fetchVisitors = async () => {
    try {
      const res = await getVisitors();
      if (res.data.success) {
        setVisitors(res.data.data);
      }
    } catch (err) {
      toast.error("Failed to load visitors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  // 🖨️ Bulk Print
  const handlePrintAll = () => {
    window.print();
  };

  // 🖨️ Single Print
  const handlePrintSingle = (visitor) => {
    const printWindow = window.open("", "_blank");

    const content = `
      <html>
        <head>
          <title>Visitor Report</title>
          <style>
            body { font-family: Arial; padding: 20px; }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #000; padding: 8px; text-align: left; }
          </style>
        </head>
        <body>
          <h2>Visitor Details</h2>
          <table>
            <tr><th>Name</th><td>${visitor.name}</td></tr>
            <tr><th>Phone</th><td>${visitor.phone}</td></tr>
            <tr><th>Purpose</th><td>${visitor.purpose}</td></tr>
            <tr><th>Check-In</th><td>${new Date(visitor.checkIn).toLocaleString()}</td></tr>
            <tr><th>Check-Out</th><td>${
              visitor.checkOut
                ? new Date(visitor.checkOut).toLocaleString()
                : "-"
            }</td></tr>
          </table>
        </body>
      </html>
    `;
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
  };

  // Filter visitors based on search
  const filteredVisitors = visitors.filter((v) => {
    const term = searchTerm.toLowerCase();
    const checkInDate = new Date(v.checkIn).toLocaleDateString();
    const checkOutDate = v.checkOut
      ? new Date(v.checkOut).toLocaleDateString()
      : "";
    return (
      v.name.toLowerCase().includes(term) ||
      v.phone.toLowerCase().includes(term) ||
      checkInDate.includes(term) ||
      checkOutDate.includes(term)
    );
  });

  return (
    <>
      <div className="container">
        <aside className="sidebar no-print">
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
          <h1>Visitor Report ({filteredVisitors.length})</h1>

          {/* Search + Print Container */}
          <div
            className="search-print-container no-print"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1rem",
              flexWrap: "wrap",
              gap: "0.5rem",
            }}
          >
            {/* Print All Button */}
            <button
              onClick={handlePrintAll}
              className="btn"
              style={{ minWidth: "150px" }}
            >
              🖨️ Print All Visitors
            </button>

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search by name, phone or date (MM/DD/YYYY)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flex: "1", padding: "8px", minWidth: "200px" }}
            />
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : filteredVisitors.length === 0 ? (
            <p>No visitors found.</p>
          ) : (
            <div ref={printRef} className="print-area">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Purpose</th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th className="no-print">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVisitors.map((v) => (
                    <tr key={v._id}>
                      <td>{v.name}</td>
                      <td>{v.phone}</td>
                      <td>{v.purpose}</td>
                      <td>{new Date(v.checkIn).toLocaleString()}</td>
                      <td>
                        {v.checkOut
                          ? new Date(v.checkOut).toLocaleString()
                          : "-"}
                      </td>
                      <td className="no-print">
                        <button
                          onClick={() => handlePrintSingle(v)}
                          className="btn"
                        >
                          🖨️ Print
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <footer className="no-print">
        <p>&copy; 2026 Visitor Management System</p>
      </footer>
    </>
  );
};

export default PrintReport;
