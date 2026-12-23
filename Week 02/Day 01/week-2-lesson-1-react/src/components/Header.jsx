import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useLanguage } from "../context/LanguageContext";
import { clearSession } from "../utilities/session";

import en from "../translations/en";
import ar from "../translations/ar";

const Header = () => {
  const { user, setUser } = useUser();
  const navigate = useNavigate();
  const canManageCars = user?.permissions.includes("manage_cars");
  const { language, setLanguage } = useLanguage();

  const translations = language === "EN" ? en : ar;

  const handleLogout = () => {
    clearSession();
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <header className="header">
        <p>
          {translations.carListings}
          {user && <span>, {user.name}</span>}
        </p>

        <div className="language-toggle" dir="ltr">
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

          {user && (
            <button type="button" onClick={handleLogout}>
              {translations.logout}
            </button>
          )}
        </div>
      </header>

      <nav aria-label="Main navigation" className="nav-bar">
        <ul className="nav-list">
          <li>
            <Link to="/">{translations.home}</Link>
          </li>

          {canManageCars && (
            <>
              <li>
                <Link to="/cars/new">{translations.addCar}</Link>
              </li>
              <li>
                <Link to="/cars/unpaginated">{translations.allCars}</Link>
              </li>
            </>
          )}

          <li>
            <a href="#dubizzle">{translations.dubizzleContact}</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Header;
