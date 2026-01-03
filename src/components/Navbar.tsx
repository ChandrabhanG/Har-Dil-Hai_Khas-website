import React from 'react';
import '../styles/Navbar.css';
// import '../styles/Sym.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img
      src="Medtronic Logo.png"
      alt="Pathological Heart Rhythm Diagram"
       style={{ maxWidth: 'auto', height: '55px', paddingTop:'25px'}}
    />
      </div>
    </nav>
  );
};

export default Navbar;
