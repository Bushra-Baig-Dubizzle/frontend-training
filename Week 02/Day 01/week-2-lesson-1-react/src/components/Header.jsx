import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useLanguage } from "../context/LanguageContext";

import en from "../translations/en";
import ar from "../translations/ar";

const Header = () => {
  const user = useUser();
  const { language, setLanguage } = useLanguage();

  const translations = language === "EN" ? en : ar;

  return (
    <>
      <header className="header">
        <p>
          {translations.carListings}, <span>{user.name}</span>
        </p>

        <div className="language-toggle">
          <span>EN</span>

          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={language === "AR"}
              onChange={(e) => setLanguage(e.target.checked ? "AR" : "EN")}
            />
            <span className="toggle-slider">
              <span className="toggle-circle"></span>
            </span>
          </label>

          <span>AR</span>
        </div>
      </header>

      <nav aria-label="Main navigation" className="nav-bar">
        <ul className="nav-list">
          <li>
            <Link to="/">{translations.home}</Link>
          </li>

          <li>
            <Link to="/cars/new">{translations.addCar}</Link>
          </li>

          <li>
            <a href="#dubizzle">{translations.dubizzleContact}</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
