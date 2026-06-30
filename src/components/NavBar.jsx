import { Link } from "react-router-dom";
import "../css/NavBar.css";
export function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Movie App</Link>
      </div>
      <div className="navbar-links">
        <Link 
          to="/" 
          className="nav-link"
          onClick={() => {
            if (window.location.pathname === "/") {
              window.dispatchEvent(new Event("resetHome"));
            }
          }}
        >
          Home
        </Link>
        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}
