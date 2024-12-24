import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./navbar";
import AboutImage from "../../Assets/Images/marvin-meyer-SYTO3xs06fU-unsplash.jpg"
const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar/>

      <section
  id="home"
  className="relative bg-gradient-to-br from-blue-500 to-indigo-500 h-screen flex flex-col items-center justify-center text-center px-6 text-white"
>
  {/* Decorative Background Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-0 w-40 h-40 bg-blue-300 rounded-full blur-3xl opacity-30"></div>
    <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-300 rounded-full blur-3xl opacity-30"></div>
    <div className="absolute top-1/3 left-1/2 w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-20 transform -translate-x-1/2"></div>
  </div>

  {/* Hero Content */}
  <h1 className="text-4xl sm:text-6xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight drop-shadow-md">
    Welcome to <span className="text-yellow-300">Campus Link</span>
  </h1>
  <p className="text-lg sm:text-xl mb-8 max-w-3xl text-gray-100">
    Your gateway to connect with societies and events across institutions. Join now to make connections that matter and spark opportunities that last forever.
  </p>
  <Link
    to="/signup"
    className="bg-yellow-300 text-blue-900 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105 shadow-lg"
  >
    Get Started
  </Link>

</section>


    {/* About Section */}
<section
  id="about"
  className="bg-gradient-to-b from-blue-50 to-white py-24 px-6"
>
   
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    {/* Left Content */}
    <div className="space-y-6 text-center ml-10 md:text-left">
      <h2 className="text-4xl md:text-5xl font-bold text-blue-500 leading-tight">
        Redefining Campus Collaboration
      </h2>
      <p className="text-lg text-gray-600 leading-relaxed">
        Campus Link is not just a platform; it’s an ecosystem designed to simplify 
        collaboration, streamline event management, and foster meaningful connections 
        between students, societies, and institutions.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-center space-x-4">
          <div className="text-blue-500 text-3xl">
            <i className="fas fa-users"></i>
          </div>
          <p className="text-gray-700 text-sm md:text-md">
            Build strong communities and lasting networks.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-green-500 text-3xl">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <p className="text-gray-700 text-sm md:text-md">
            Manage events seamlessly and stay organized.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-yellow-500 text-3xl">
            <i className="fas fa-lightbulb"></i>
          </div>
          <p className="text-gray-700 text-sm md:text-md">
            Empower innovation with intuitive tools.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-purple-500 text-3xl">
            <i className="fas fa-chart-line"></i>
          </div>
          <p className="text-gray-700 text-sm md:text-md">
            Track and measure progress effectively.
          </p>
        </div>
      </div>
    </div>

    {/* Right Content */}
    <div className="flex justify-center sm:justify-start md:justify-end ml-10 sm:mr-10 md:mr-20 relative">
  <div className="w-40 h-40 sm:w-80 sm:h-80 md:w-80 md:h-80 bg-blue-100 rounded-full overflow-hidden shadow-lg relative">
    <img
      src={AboutImage}
      alt="Campus Collaboration"
      className="w-full h-full object-cover"
    />
  </div>
    </div>
  </div>
</section>


    {/* Features Section */}
<section
  id="features"
  className="bg-gradient-to-br from-blue-100 via-white to-blue-50 py-28 flex flex-col items-center text-center px-6"
>
  <h2 className="text-5xl font-bold text-blue-500 tracking-tight leading-snug mb-12">
    Explore Our Features
  </h2>
  <div className="grid md:grid-cols-3 gap-12 max-w-6xl">
    {/* Feature 1 */}
    <div className="p-6 bg-white rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl">
      <div className="flex justify-center items-center mb-4">
        <span className="text-5xl text-blue-500">
          <i className="fas fa-users"></i>
        </span>
      </div>
      <h3 className="text-2xl font-semibold mb-2 text-blue-500">
        Community Building
      </h3>
      <p className="text-gray-700">
        Easily join and manage societies to grow your community.
      </p>
    </div>
    {/* Feature 2 */}
    <div className="p-6 bg-white rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl">
      <div className="flex justify-center items-center mb-4">
        <span className="text-5xl text-green-500">
          <i className="fas fa-calendar-alt"></i>
        </span>
      </div>
      <h3 className="text-2xl font-semibold mb-2 text-green-500">
        Event Tracking
      </h3>
      <p className="text-gray-700">
        Stay updated with the latest events and activities.
      </p>
    </div>
    {/* Feature 3 */}
    <div className="p-6 bg-white rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl">
      <div className="flex justify-center items-center mb-4">
        <span className="text-5xl text-yellow-500">
          <i className="fas fa-handshake"></i>
        </span>
      </div>
      <h3 className="text-2xl font-semibold mb-2 text-yellow-500">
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
  className="bg-gradient-to-b from-blue-50 to-white min-h-screen flex flex-col justify-center items-center px-6 py-12"
>
  <h2 className="text-4xl font-bold mb-6 text-blue-500 text-center">Get in Touch</h2>
  <p className="max-w-3xl text-gray-700 mb-8 text-center">
    We're here to help! Reach out with any questions, feedback, or ideas, and we'll get back to you as soon as possible.
  </p>
  <div className="flex flex-col sm:flex-row items-center gap-10 sm:gap-16">
    {/* Contact Information */}
    <div className="bg-white p-8 rounded-lg shadow-md max-w-sm w-full">
      <h3 className="text-2xl font-semibold text-blue-500 mb-4">Contact Details</h3>
      <ul className="space-y-4 text-gray-700">
        <li className="flex items-center gap-4">
          <i className="fas fa-envelope text-blue-500"></i>
          <span>mu.tayyab001@gmail.com</span>
        </li>
        <li className="flex items-center gap-4">
          <i className="fas fa-phone-alt text-blue-500"></i>
          <span>+923074369732</span>
        </li>
        <li className="flex items-center gap-4">
          <i className="fas fa-map-marker-alt text-blue-500"></i>
          <span>UET Lahore</span>
        </li>
      </ul>
    </div>

    {/* Contact Form */}
    <form className="bg-white p-8 rounded-lg shadow-md max-w-lg w-full space-y-4">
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
        className="w-full bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all"
      >
        Send Message
      </button>
    </form>
  </div>
</section>

{/* Footer */}
<footer className="bg-blue-100 text-gray-700 py-6 text-center">
  <p>&copy; 2024 Campus Link. All rights reserved.</p>
</footer>

    </div>
  );
};

export default Home;
