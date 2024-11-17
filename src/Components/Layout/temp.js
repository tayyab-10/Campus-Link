import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar/>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-blue-100 h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <h1 className="text-5xl font-bold text-blue-500 mb-4">
          Welcome to Campus Link
        </h1>
        <p className="text-lg text-gray-700 mb-8 max-w-2xl">
          Your gateway to connect with societies and events across institutions. Join now to make connections that matter.
        </p>
        <Link
          to="/signup"
          className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 font-medium"
        >
          Get Started
        </Link>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="bg-white h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-500">About Us</h2>
        <p className="max-w-3xl text-gray-700">
          Campus Link simplifies collaboration between students, societies, and institutions. 
          A platform designed to help you manage events, build communities, and grow together.
        </p>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="bg-blue-100 h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-500">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2 text-blue-500">
              Community Building
            </h3>
            <p className="text-gray-700">
              Easily join and manage societies to grow your community.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2 text-blue-500">
              Event Tracking
            </h3>
            <p className="text-gray-700">
              Stay updated with the latest events and activities.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold mb-2 text-blue-500">
              Seamless Collaboration
            </h3>
            <p className="text-gray-700">
              Work together across institutions with ease.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-white h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-500">Contact Us</h2>
        <p className="max-w-3xl text-gray-700 mb-8">
          We'd love to hear from you! Send us a message, and our team will respond promptly.
        </p>
        <form className="max-w-xl space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="5"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-100 text-gray-700 py-6 text-center">
        <p>&copy; 2024 Campus Link. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
