import React from "react";
import "../styles/Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="mdt-footer">
      <div className="footer-top">
        <div className="footer-left">
          <h2 className="footer-logo">Medtronic</h2>
          <p className="footer-tagline">Engineering the extraordinary</p>
        </div>

        <div className="footer-right">
          <a href="#">Privacy Statement</a>|
          <a href="#">Terms of Use</a>|
          <a href="#">Contact</a>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <span className="footer-code"><b>UC202108928cEN-DCH042135 </b></span>
        <span className="footer-updated">Last Updated October 2022</span>
        <span className="footer-copy">© 2025 Medtronic</span>
      </div>
    </footer>
  );
};

export default Footer;
