import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">

        {/* Logo */}
        <div className="logo">
          ANRA<span>Studio</span>
        </div>

        {/* Desktop Nav */}
        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">Contact</a>
        </nav>

        {/* Button */}
        <button className="btn">Get Started</button>

        {/* Mobile menu icon */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobileMenu">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">Contact</a>
          <button className="btn mobileBtn">Get Started</button>
        </div>
      )}
    </header>
  );
}

export default Header;