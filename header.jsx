import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../contex/theme";
import "../Style/header.css";

const Header = ({
  pageTitle = "Dashboard",
  pageMessage = "Welcome back",
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">

      {/* Left */}
      <div className="header-left">
        <h2 className="header-title">
          {pageTitle}
        </h2>

        <p className="header-message">
          {pageMessage}
        </p>
      </div>

      {/* Right */}
      <div className="header-right">

        {/* Theme Toggle */}
        <button
          type="button"
          className="theme-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={20} strokeWidth={2} />
          ) : (
            <Sun size={20} strokeWidth={2} />
          )}
        </button>

        {/* User */}
        <div className="header-user">

          {/* User Initials */}
          <div className="user-avatar">
            FH
          </div>

          {/* User Details */}
          <div className="user-info">
            <h4>Faseeh Hasan</h4>
            <span>Administrator</span>
          </div>

        </div>

      </div>
    </header>
  );
};

export default Header;