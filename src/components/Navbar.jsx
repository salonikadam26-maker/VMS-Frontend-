import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar">
      <div className="logo">Visitor Management</div>

      <ul className="nav-links">
        <li>
          <Link to="/dashboard" className={isActive("/dashboard")}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/aboutus" className={isActive("/aboutus")}>
            About
          </Link>
        </li>

        {/* <li>
          <Link
            to="/managementvisitor"
            className={isActive("/managementvisitor")}
          >
            Visitors
          </Link>
        </li>

        <li>
          <Link to="/printreport" className={isActive("/printreport")}>
            Reports
          </Link>
        </li> */}
      </ul>

      
    </nav>
  );
}

export default Navbar;
