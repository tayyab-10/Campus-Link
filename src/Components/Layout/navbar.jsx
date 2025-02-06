import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white text-gray-900 sticky top-0 z-50 shadow-md">
      <nav className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link
  to="/"
  className="text-3xl font-extrabold tracking-wide px-5 py-1 bg-gray-100 text-blue-700 rounded-full shadow-md"
>
  Campus<span className="text-cyan-500">Link</span>
</Link>






        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="text-lg font-medium hover:text-blue-600 transition-all">
            Home
          </a>
          <a href="#about" className="text-lg font-medium hover:text-blue-600 transition-all">
            About
          </a>
          <a href="#features" className="text-lg font-medium hover:text-blue-600 transition-all">
            Features
          </a>
          <a href="#contact" className="text-lg font-medium hover:text-blue-600 transition-all">
            Contact
          </a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/signup"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-blue-700 shadow-md"
          >
            Get Started
          </Link>
        </div>

        {/* Hamburger Menu (Mobile) */}
        <div className="md:hidden flex items-center">
          <button
            className="text-gray-900 focus:outline-none"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white text-gray-900 shadow-md border-t">
          <div className="flex flex-col space-y-4 py-4 px-6">
            <a href="#home" className="text-lg font-medium hover:text-blue-600 transition-all" onClick={() => setIsMenuOpen(false)}>
              Home
            </a>
            <a href="#about" className="text-lg font-medium hover:text-blue-600 transition-all" onClick={() => setIsMenuOpen(false)}>
              About
            </a>
            <a href="#features" className="text-lg font-medium hover:text-blue-600 transition-all" onClick={() => setIsMenuOpen(false)}>
              Features
            </a>
            <a href="#contact" className="text-lg font-medium hover:text-blue-600 transition-all" onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium text-center transition-all duration-300 hover:bg-blue-700 shadow-md"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
