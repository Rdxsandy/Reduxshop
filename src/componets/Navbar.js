import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const navStyle = {
    backgroundColor: "#2563eb", // blue-600
    color: "white",
    padding: "1rem 1.5rem",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "white",
    fontSize: "1.125rem",
    marginLeft: "1.5rem",
    transition: "color 0.2s",
  };

  const brandStyle = {
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "white",
    textDecoration: "none",
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        {/* Brand */}
        <Link to="/" style={brandStyle}>
          VoyageVenue
        </Link>

        {/* Navigation Links */}
        <div>
          <Link
            to="/"
            style={linkStyle}
            onMouseOver={(e) => (e.target.style.color = "#e5e7eb")}
            onMouseOut={(e) => (e.target.style.color = "white")}
          >
            Home
          </Link>
          <Link
            to="/cart"
            style={linkStyle}
            onMouseOver={(e) => (e.target.style.color = "#e5e7eb")}
            onMouseOut={(e) => (e.target.style.color = "white")}
          >
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};
