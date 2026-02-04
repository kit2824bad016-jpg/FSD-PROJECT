import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="navbar">
      <h2 className="logo">Blood Bank</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/add-donor">Add Donor</Link></li>
        <li><Link to="/donors">View Donors</Link></li>
        <li><Link to="/request">Request Blood</Link></li>
      </ul>
    </nav>
  );
}
