import { Link } from "react-router-dom";
import { FaGift } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">

     <FaGift className="logo-icon" />

        <h2>ToyLand</h2>

      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/toys">Toys</Link>

        <Link to="/about">About</Link>

      </div>

    </nav>
  );
}

export default Navbar;