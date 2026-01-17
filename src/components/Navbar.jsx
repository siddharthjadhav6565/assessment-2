import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="nav-logo">Online Library</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/books">Browse Books</Link>
          <Link to="/add-book">Add Book</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
