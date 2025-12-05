import React from "react";

const NavBar = () => {
  return (
    <header>
      <div className="container">
        <div>
          <strong>ITM University</strong>
        </div>
        <nav>
          <a href="#about">About</a>
          <a href="#departments">Departments</a>
          <a href="#admissions">Admissions</a>
          <a href="#faculty">Faculty</a>
          <a href="#facilities">Facilities</a>
          <a href="#contact" className="btn-apply">Apply</a>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
