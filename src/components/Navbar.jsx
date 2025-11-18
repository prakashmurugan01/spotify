import React, { useState } from "react";
import "./Navbar.css";
import logo from "../assets/spotify-logo.png";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar px-4 py-3 bg-dark text-white">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo Section */}
        <div className="d-flex align-items-center">
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src={logo}
              alt="Spotify"
              style={{ height: "35px", marginRight: "10px" }}
            />
            <span className="fw-bold fs-5 text-white">Spotify</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler d-lg-none border-0 text-white"
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          style={{ background: 'none' }}
        >
          <span className={`navbar-toggler-icon ${isMenuOpen ? 'active' : ''}`}>
            ☰
          </span>
        </button>

        {/* Navigation Links */}
        <ul className={`navbar-nav d-flex list-unstyled m-0 ${isMenuOpen ? 'd-flex flex-column position-absolute top-100 start-0 w-100 bg-dark p-3 d-lg-flex flex-lg-row position-lg-static' : 'd-none d-lg-flex flex-lg-row'}`}>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className={`nav-link text-white text-decoration-none ${isActiveLink('/') ? 'active' : ''}`}
              to="/"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className="nav-link text-white text-decoration-none"
              to="/premium"
              onClick={() => setIsMenuOpen(false)}
            >
              Premium
            </Link>
          </li>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className="nav-link text-white text-decoration-none"
              to="/support"
              onClick={() => setIsMenuOpen(false)}
            >
              Support
            </Link>
          </li>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className="nav-link text-white text-decoration-none"
              to="/download"
              onClick={() => setIsMenuOpen(false)}
            >
              Download
            </Link>
          </li>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className={`nav-link text-white text-decoration-none ${isActiveLink('/signup') ? 'active' : ''}`}
              to="/signup"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign up
            </Link>
          </li>
          <li className="nav-item px-lg-3 py-2 py-lg-0">
            <Link
              className={`btn btn-success btn-sm ${isActiveLink('/login') ? 'active' : ''}`}
              to="/login"
              onClick={() => setIsMenuOpen(false)}
            >
              Log in
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;