import React from "react";

const Header = () => {
  return (
    <>
      <header className="header">
        <p>Car Listings</p>
      </header>

      <nav aria-label="Main navigation" className="nav-bar">
        <ul className="nav-list">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#cars">Available Cars</a>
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
