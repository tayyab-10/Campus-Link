import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import Navbar from "./navbar";

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut", delayChildren: 0.4, staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Floating cursor effect
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
      <>
    <div className="min-h-screen bg-gray-50 text-gray-900 pt-16">
      <Navbar/>
      {/* Custom cursor */}
      <motion.div
        className="fixed w-8 h-8 rounded-full bg-blue-500/20 pointer-events-none z-50"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
          scale: isHovering ? 2 : 1,
          opacity: isHovering ? 0.6 : 0.3
        }}
        transition={{ type: "spring", mass: 0.1 }}
      />

      {/* Hero Section */}
      <motion.section
        id="home"
        className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto text-center space-y-8 mt-16">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white"
            variants={itemVariants}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Unify Your <span className="text-blue-100">Campus Experience</span>
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Campus Link brings students, societies, and events together in one powerful platform. 
            <span className="block mt-2 font-medium">Collaborate, organize, and connect like never before.</span>
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row justify-center gap-4" variants={itemVariants}>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Link
                to="/signup"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start for Free
              </Link>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Link
                to="/about"
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Explore Features
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/10 rounded-full"
              style={{
                width: Math.random() * 200 + 100,
                height: Math.random() * 200 + 100,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{
                y: [0, Math.random() * 100 - 50],
                x: [0, Math.random() * 100 - 50],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.span 
              className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Powerful Features
            </motion.span>
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
              variants={itemVariants}
            >
              Power Your <span className="text-blue-600">Campus Life</span>
            </motion.h2>
            <motion.p className="text-lg text-gray-600 max-w-2xl mx-auto" variants={itemVariants}>
              Everything you need to enhance your university experience in one place
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={itemVariants}
          >
            {[
              {
                icon: "fas fa-users",
                title: "Community Hub",
                desc: "Join or create societies to connect with peers and build lasting networks.",
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                icon: "fas fa-calendar-alt",
                title: "Event Mastery",
                desc: "Effortlessly plan, track, and promote campus events in one place.",
                color: "text-green-600",
                bg: "bg-green-50"
              },
              {
                icon: "fas fa-handshake",
                title: "Seamless Collaboration",
                desc: "Work on projects across campuses with real-time tools.",
                color: "text-purple-600",
                bg: "bg-purple-50"
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className={`p-8 ${feature.bg} rounded-xl hover:shadow-xl transition-all duration-300`}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-lg flex items-center justify-center mb-6`}>
                  <i className={`${feature.icon} ${feature.color} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
                <div className="mt-6">
                  <Link 
                    to="/features" 
                    className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div className="space-y-6" variants={itemVariants}>
            <motion.span 
              className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium"
              whileHover={{ scale: 1.05 }}
            >
              Why Choose Us
            </motion.span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
              The <span className="text-blue-600">Complete Solution</span> for Campus Life
            </h2>
            <p className="text-lg text-gray-600">
              Campus Link is the all-in-one solution for students, societies, and campuses. 
              Streamline collaboration, organize events, and connect effortlessly.
            </p>
            <ul className="space-y-4 text-gray-600">
              {[
                "Unified platform for all campus activities",
                "Real-time collaboration tools",
                "Free to use, no credit card needed",
                "Customizable for your university's needs"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-center space-x-3"
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                >
                  <i className="fas fa-check-circle text-blue-600 text-lg"></i>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Link
                to="/signup"
                className="inline-block bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                <div className="bg-blue-100 w-full h-full flex items-center justify-center">
                  <i className="fas fa-university text-blue-600 text-5xl"></i>
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Trusted by Students</h3>
                <p className="text-gray-600 italic">"Campus Link made our society events a breeze!"</p>
                <div className="mt-4 flex items-center justify-center space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-400"></i>
                  ))}
                </div>
                <p className="mt-2 font-semibold text-gray-900">Sarah K., UET Lahore</p>
              </div>
            </div>
            <div className="absolute -z-10 -inset-4 bg-blue-100/50 rounded-xl blur-lg"></div>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        id="testimonials"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div className="mb-16" variants={itemVariants}>
            <motion.span 
              className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Testimonials
            </motion.span>
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
              variants={itemVariants}
            >
              Students <span className="text-blue-600">Love</span> Campus Link
            </motion.h2>
            <motion.p className="text-lg text-gray-600 max-w-2xl mx-auto" variants={itemVariants}>
              Don't just take our word for it - hear what our users have to say
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={itemVariants}
          >
            {[
              {
                quote: "Organizing events has never been easier! Our society's productivity increased by 200%.",
                author: "Ahmed R., Student Leader",
                role: "Computer Science Society"
              },
              {
                quote: "Collaboration across campuses is seamless. We've connected with students from 5 different universities.",
                author: "Emma L., Campus Ambassador",
                role: "Debate Club President"
              },
              {
                quote: "The best platform for student networking! We've grown our society membership by 150%.",
                author: "Ali M., Society President",
                role: "Entrepreneurship Society"
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 text-left"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-400 mr-1"></i>
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    <i className="fas fa-user text-blue-600"></i>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-500"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6"
            variants={itemVariants}
          >
            Ready to Transform Your Campus Experience?
          </motion.h2>
          <motion.p
            className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Join thousands of students and societies already using Campus Link
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            variants={itemVariants}
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Link
                to="/signup"
                className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started for Free
              </Link>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <Link
                to="/contact"
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Request Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16" variants={itemVariants}>
            <motion.span 
              className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Contact Us
            </motion.span>
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
              variants={itemVariants}
            >
              Let's <span className="text-blue-600">Connect</span>
            </motion.h2>
            <motion.p className="text-lg text-gray-600 max-w-2xl mx-auto" variants={itemVariants}>
              Have questions or ideas? Reach out and let's make your campus experience better together.
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-0"
            variants={itemVariants}
          >
            <div>
              <div className="space-y-8 ml-20 mt-10">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Details</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-envelope text-blue-600"></i>
                      </div>
                      <div>
                        <p className="text-gray-500">Email us at</p>
                        <a href="mailto:mu.tayyab001@gmail.com" className="text-gray-900 font-medium hover:text-blue-600 transition">mu.tayyab001@gmail.com</a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-phone-alt text-blue-600"></i>
                      </div>
                      <div>
                        <p className="text-gray-500">Call us at</p>
                        <a href="tel:+923074369732" className="text-gray-900 font-medium hover:text-blue-600 transition">+92 307 4369732</a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-map-marker-alt text-blue-600"></i>
                      </div>
                      <div>
                        <p className="text-gray-500">Find us at</p>
                        <p className="text-gray-900 font-medium">UET Lahore, Pakistan</p>
                      </div>
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    {[
                      { icon: "fab fa-twitter", color: "text-blue-400" },
                      { icon: "fab fa-linkedin", color: "text-blue-600" },
                      { icon: "fab fa-instagram", color: "text-pink-500" },
                      { icon: "fab fa-facebook", color: "text-blue-700" }
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href="#"
                        className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center ${social.color} hover:bg-gray-200 transition`}
                        whileHover={{ y: -3 }}
                      >
                        <i className={social.icon}></i>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center">
                <span className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center mr-2">
                  <i className="fas fa-link text-white text-sm"></i>
                </span>
                Campus Link
              </h3>
              <p className="text-gray-400">
                Connecting students, societies, and campuses in one powerful platform.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: "fab fa-twitter", color: "hover:text-blue-400" },
                  { icon: "fab fa-linkedin", color: "hover:text-blue-500" },
                  { icon: "fab fa-instagram", color: "hover:text-pink-400" },
                  { icon: "fab fa-facebook", color: "hover:text-blue-600" }
                ].map((social, i) => (
                  <a key={i} href="#" className={`text-gray-400 ${social.color} transition`}>
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                {[
                  { text: "Features", link: "/features" },
                  { text: "Pricing", link: "/pricing" },
                  { text: "Updates", link: "/updates" },
                  { text: "Roadmap", link: "/roadmap" }
                ].map((item, i) => (
                  <li key={i}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition">
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-3">
                {[
                  { text: "Blog", link: "/blog" },
                  { text: "Help Center", link: "/help" },
                  { text: "Tutorials", link: "/tutorials" },
                  { text: "Community", link: "/community" }
                ].map((item, i) => (
                  <li key={i}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition">
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                {[
                  { text: "About Us", link: "/about" },
                  { text: "Careers", link: "/careers" },
                  { text: "Privacy Policy", link: "/privacy" },
                  { text: "Terms of Service", link: "/terms" }
                ].map((item, i) => (
                  <li key={i}>
                    <Link to={item.link} className="text-gray-400 hover:text-white transition">
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Campus Link. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white text-sm transition">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
};

export default Home;