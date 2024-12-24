import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from "../../Assets/Images/Screenshot_2024-10-22_143329-removebg-preview.png"
const Navbar = () => {

  return (
    <div>
    {/* Navbar */}
    <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6">
          {/* Logo */}
          <div className="text-base font-bold text-blue-500 sm:text-2xl">
            Campus<span className="text-gray-800">Link</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-blue-500">
              Home
            </a>
            <a href="#about" className="hover:text-blue-500">
              About
            </a>
            <a href="#features" className="hover:text-blue-500">
              Features
            </a>
            <a href="#contact" className="hover:text-blue-500">
              Contact
            </a>
          </div>

          {/* Buttons */}
          <div className="space-x-4 text-xs">
            <Link
              to="/login"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-100"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>
  </div>
  )
}

export default Navbar