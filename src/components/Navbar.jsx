import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function Navbar({ brandName, tagline }) {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check if user has a saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
      document.body.className = savedTheme;
    } else {
      document.body.className = 'dark';
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    const themeClass = newTheme ? 'dark' : 'light';
    document.body.className = themeClass;
    localStorage.setItem('theme', themeClass);
  };

  return (
    <nav className="navbar premium-nav">

      {/* LEFT */}
      <div className="nav-left">
        <div className="logo-box">JS</div>
        <div className="brand-container">
          <h2 className="brand">{brandName}</h2>
          <p className="brand-tagline">{tagline}</p>
        </div>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <button onClick={toggleTheme} className="theme-toggle" title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          {darkMode ? '☀️' : '🌙'}
        </button>
        <Link to="/profile" className="avatar">VK</Link>
      </div>
    </nav>
  );
}

// Props Validation using PropTypes
Navbar.propTypes = {
  brandName: PropTypes.string,
  tagline: PropTypes.string
};

// Default Props
Navbar.defaultProps = {
  brandName: "JobSphere",
  tagline: "Find your dream job easily 🚀"
};

export default Navbar;