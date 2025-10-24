import React from "react";

export default function Footer() {
  return (
    <footer className="footer reactive-hover">
      <div className="footer-inner">
        <div className="footer-left">
          <img src="/assets/images/frances-black.png" alt="Frances logo" className="footer-logo" />
        </div>

        <div className="footer-center">
          <p>Frances | <a href="mailto:jamesfrances.zamora@vsu.edu.ph">jamesfrances.zamora@vsu.edu.ph</a> | <a href="tel:+639567646896">+63 956 764 6896</a></p>
          <p>Matlang, Isabel, Leyte</p>
        </div>

        <div className="footer-right">
          <p>© 2025 Frances</p>
        </div>
      </div>
    </footer>
  );
}