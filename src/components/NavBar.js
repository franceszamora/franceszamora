import React from "react";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <img src="/assets/images/frances.png" alt="Frances logo" className="logo reactive-hover" />
      </div>

      <nav className="links" aria-label="Main navigation">
        <a href="#home" className="nav-link">Home</a>
        <a href="#portfolio" className="nav-link">Portfolio</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>

      <div className="social">
        <a href="https://facebook.com/noturfrans" target="_blank" rel="noreferrer">
          <img src="/assets/images/facebook.png" alt="Facebook" />
        </a>
        <a href="https://twitter.com/noturfrans" target="_blank" rel="noreferrer">
          <img src="/assets/images/twitter.png" alt="Twitter" />
        </a>
        <a href="https://instagram.com/franscz" target="_blank" rel="noreferrer">
          <img src="/assets/images/instagram.png" alt="Instagram" />
        </a>
      </div>
    </header>
  );
}