import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        User<span>Hub</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        
        <li><Link to="/users">All Users</Link></li>
      </ul>

      <Link to="/register" className="nav-register">
        Register
      </Link>
    </nav>
  );
}

export default Navbar;