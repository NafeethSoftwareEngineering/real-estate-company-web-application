import React, { useEffect, useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { RiUser5Line } from "react-icons/ri";
import { FiMenu } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">
        <RiUser5Line className="react-icon" />
        <span>EstateHorizon</span>
      </div>

      <ul className={`nav-link ${open ? "active" : ""}`}>
        <li onClick={() => scrollToSection("hero")}>
          <a>Home</a>
        </li>
        <li onClick={() => scrollToSection("listings")}>
          <a>Properties</a>
        </li>

        <li onClick={() => scrollToSection("about")}>
          <a>About</a>
        </li>

        <li onClick={() => scrollToSection("contact")}>
          <a>Contact</a>
        </li>
      </ul>

      <div className="nav-button">
        <a href="" className="nav-button-icon">
          <FaRegHeart />
        </a>
        <button className="login-btn desktop-login">List Property</button>
      </div>

      <div className="menu-btn">
        <FiMenu className="menu-btn-icon" onClick={() => setOpen(!open)} />
      </div>
    </nav>
  );
};

export default Navbar;
