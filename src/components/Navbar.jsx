import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import navLinks from "./NavbarLinks";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <header className="fixed w-full z-50 bg-black text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Ayushi Dev</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNav(link.path)}
              className="capitalize hover:text-green-400 transition"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {isOpen && (
        <div className="md:hidden bg-black px-4 pb-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNav(link.path)}
              className="block w-full text-left py-2 hover:text-green-500"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
