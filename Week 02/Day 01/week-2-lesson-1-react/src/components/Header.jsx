import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

const Header = () => {
  const user = useUser();
  return (
    <>
      <header className="header">
        <p>
          Car Listings, <span>{user.name}</span>
        </p>
      </header>

      <nav aria-label="Main navigation" className="nav-bar">
        <ul className="nav-list">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/cars/new">Add Car</Link>
          </li>

          <li>
            <a href="#dubizzle">Dubizzle Contact</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
