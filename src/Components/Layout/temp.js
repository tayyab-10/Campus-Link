import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import Navbar from "./navbar";
import { message } from "antd";
import { useDispatch } from "react-redux";
import { contactSupport } from "../../Actions/userActions";

const Home = () => {
  const dispatch=useDispatch()
  const [activePlan, setActivePlan] = useState('monthly');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [activePaymentTab, setActivePaymentTab] = useState('bank');
    const [sending, setSending] = useState(false);
    const [formData, setFormData] = useState({ 
      name: "", 
      email: "", 
      subject: "", 
      message: "" 
    });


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

  
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };
  
    const handleSendMessage = async (e) => {
  if (e && typeof e.preventDefault === "function") {
    e.preventDefault();
  }
  
  if (sending) return;

  // Basic validation
  if (!formData.name || !formData.email || !formData.subject || !formData.message) {
    message.error("Please fill in all fields");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    message.error("Please enter a valid email address");
    return;
  }

  setSending(true);
  try {
    await dispatch(contactSupport(formData));
    message.success("Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  } catch (error) {
    console.error("Send message error:", error);
    message.error("Failed to send message. Please try again.");
  } finally {
    setSending(false);
  }
};

  // Floating cursor effect
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

     useEffect(() => {
       localStorage.clear();
     }, []);
     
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

      {/* /* Hero Section */} 
        <motion.section
          id="home"
          className="relative min-h-[100vh] md:min-h-[90vh] flex items-center justify-center px-4 lg:px-8 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <div className="max-w-6xl mx-auto text-center space-y-8 md:mt-16 mt-0">
            <motion.h1
          className="text-6xl xs:text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white"
          variants={itemVariants}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
            >
          Unify Your <span className="text-blue-100">Campus Experience</span>
            </motion.h1>
            <motion.p
              className="text-xl xs:text-lg sm:text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto text-center px-4 py-2 leading-relaxed"
              variants={itemVariants}
            >
              <span className="block font-normal">Campus Link brings students, societies, and events together in one powerful platform.</span>
              <span className="block mt-2 font-normal">Collaborate, organize, and connect like never before.</span>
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
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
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
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              The <span className="text-blue-600">Complete Solution</span> for Campus Life
            </h2>
            <p className="text-lg text-gray-600">
              Campus Link is the all-in-one solution for students, societies, and campuses. 
              Streamline collaboration, organize events, and connect effortlessly.
            </p>
            <ul className="space-y-6 text-gray-600">
              <div className="space-y-2 w-full">
                {[
                  "Real-time collaboration and chat tools",
                  "Advanced event management & analytics",
                  "Role-based dashboards for Presidents, Vice-Presidents, Leads, and Members",
                  "Mobile-friendly and accessible anywhere",
                  "Secured with end-to-end encryption",
                  "Customizable user roles and permissions",
                  "Integrated notifications and reminders",      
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
              </div>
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
                <p className="mt-2 font-semibold text-gray-900">Laiba Tariq., UET Lahore</p>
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
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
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
                author: "Ghous Ahmad., Student Leader",
                role: "MLSA Club"
              },
              {
                quote: "Collaboration across campuses is seamless. We've connected with students from 5 different universities.",
                author: "Zainab Idrees., Campus Ambassador",
                role: "Arbisoft Lahore"
              },
              {
                quote: "The best platform for student networking! We've grown our society membership by 150%.",
                author: "Hassan Nawaz., Society President",
                role: "GDG Club"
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
              <a
                href="#contact"
                className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
              >
                Request Demo
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

     {/* Pricing Section */}
<motion.section
  id="pricing"
  className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-100"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-100px" }}
  variants={containerVariants}
>
  <div className="max-w-5xl mx-auto text-center">
    <motion.h2
      className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
      variants={itemVariants}
    >
      Flexible <span className="text-blue-600">Pricing</span> for Every Campus
    </motion.h2>
    <motion.p className="text-lg text-blue-600 mb-12 max-w-2xl mx-auto" variants={itemVariants}>
      Choose a plan that fits your needs. No hidden fees. Cancel anytime.
    </motion.p>

    {/* Billing toggle */}
    <motion.div className="flex justify-center mb-12" variants={itemVariants}>
      <div className="bg-white p-1 rounded-full shadow-inner border border-gray-200">
        <div className="flex">
          <button 
            className={`px-6 py-2 rounded-full font-medium transition-all ${activePlan === 'monthly' ? 'bg-blue-600 text-white shadow' : 'text-gray-600'}`}
            onClick={() => setActivePlan('monthly')}
          >
            Monthly
          </button>
          <button 
            className={`px-6 py-2 rounded-full font-medium transition-all ${activePlan === 'yearly' ? 'bg-green-600 text-white shadow' : 'text-gray-600'}`}
            onClick={() => setActivePlan('yearly')}
          >
            Yearly <span className="text-xs ml-1">(2 months free)</span>
          </button>
        </div>
      </div>
    </motion.div>

    <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-10 justify-center" variants={itemVariants}>
      {/* Monthly Plan */}
      <motion.div
        className={`relative p-10 rounded-2xl shadow-xl border flex flex-col items-center transition-all duration-300 ${activePlan === 'monthly' ? 'bg-white border-blue-200 scale-105' : 'bg-gray-50 border-gray-200'}`}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        {activePlan === 'monthly' && (
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-1 rounded-full text-sm font-semibold shadow">
            Most Popular
          </span>
        )}
        <h3 className="text-2xl font-bold text-blue-600 mb-2">Monthly Plan</h3>
        <div className="mb-4">
          <p className="text-5xl font-bold text-gray-900">3000 <span className="text-lg font-normal">PKR/month</span></p>
        </div>
        <ul className="text-gray-600 mb-8 space-y-3 text-left w-full max-w-xs mx-auto">
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-blue-500 mt-1"></i>
            <span>All premium features unlocked</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-blue-500 mt-1"></i>
            <span>Up to 500 active users</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-blue-500 mt-1"></i>
            <span>24/7 email support</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-blue-500 mt-1"></i>
            <span>Cancel anytime</span>
          </li>
        </ul>
        <button
          className={`px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all duration-300 w-full max-w-xs ${activePlan === 'monthly' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setShowPaymentModal(true)}
        >
          {activePlan === 'monthly' ? 'Get Started' : 'Choose Monthly'}
        </button>
      </motion.div>

      {/* Yearly Plan */}
      <motion.div
        className={`relative p-10 rounded-2xl shadow-xl border flex flex-col items-center transition-all duration-300 ${activePlan === 'yearly' ? 'bg-gradient-to-br from-green-50 via-white to-green-100 border-green-200 scale-105' : 'bg-gray-50 border-gray-200'}`}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        {activePlan === 'yearly' && (
          <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-green-600 text-white px-5 py-1 rounded-full text-sm font-semibold shadow">
            Best Value
          </span>
        )}
        <h3 className="text-2xl font-bold text-green-600 mb-2">Yearly Plan</h3>
        <div className="mb-4">
          <p className="text-5xl font-bold text-gray-900">30000 <span className="text-lg font-normal">PKR/year</span></p>
          <p className="text-sm text-gray-500 mt-1">2 months free (Save 6000 PKR - Pay for 10 months, get 12 months access)</p>
          <p className="text-sm text-gray-500 mt-1">Equivalent to 2500 PKR/month</p>
        </div>
        <ul className="text-gray-600 mb-8 space-y-3 text-left w-full max-w-xs mx-auto">
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-green-500 mt-1"></i>
            <span>Everything in Monthly, plus:</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-green-500 mt-1"></i>
            <span>2 months free compared to monthly</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-green-500 mt-1"></i>
            <span>Priority customer support</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-green-500 mt-1"></i>
            <span>Exclusive early access to new features</span>
          </li>
        </ul>
        <button
          className={`px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all duration-300 w-full max-w-xs ${activePlan === 'yearly' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setShowPaymentModal(true)}
        >
          {activePlan === 'yearly' ? 'Get Started' : 'Choose Yearly'}
        </button>
      </motion.div>
    </motion.div>
 {/* Payment Modal */}
{showPaymentModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
    <motion.div
      className="w-full max-w-md mx-4 bg-white border border-gray-300 flex flex-col" // professional look
      style={{ minHeight: '520px', maxHeight: '90vh', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {/* Modal Header */}
      <div className="px-6 py-3 border-b border-gray-200 bg-gray-50 flex items-center justify-between" style={{ borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}>
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <i className="fas fa-credit-card text-blue-600"></i>
          Complete Your Payment
        </h2>
        <button
          className="text-gray-500 hover:text-blue-600 text-xl transition-colors"
          onClick={() => setShowPaymentModal(false)}
          aria-label="Close"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      <div className="px-6 py-2 text-xs text-gray-500 border-b border-gray-200 bg-gray-50">
        <i className="fas fa-lock mr-1"></i>
        Secure payment processing
      </div>

      {/* Payment Tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="flex">
          {['bank', 'jazzcash'].map(opt => (
            <button
              key={opt}
              className={`flex-1 py-2 font-medium text-sm focus:outline-none transition-all border-b-2 ${activePaymentTab === opt ? 
                (opt === 'bank' ? 'border-blue-600 text-blue-700 bg-blue-50' : 
                 'border-yellow-500 text-yellow-700 bg-yellow-50') : 
                'border-transparent text-gray-500 bg-white hover:bg-gray-50'}`}
              onClick={() => setActivePaymentTab(opt)}
            >
              {opt === 'bank' ? 'Bank Transfer' : 'JazzCash'}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Content */}
      <div className="p-6 flex-1 overflow-y-auto bg-white">
        {activePaymentTab === 'bank' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <i className="fas fa-university text-blue-600 text-lg"></i>
              <span className="text-base font-semibold text-gray-800">Bank Transfer Details</span>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-md p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Bank Name:</span>
                <span className="text-gray-800 font-semibold">MCB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Account Title:</span>
                <span className="text-gray-800 font-semibold">Usman Haider</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Account Number:</span>
                <span className="text-gray-800 font-semibold">4523373309420017</span>
              </div>
            </div>
          </div>
        )}
        {activePaymentTab === 'jazzcash' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <i className="fas fa-mobile-alt text-yellow-600 text-lg"></i>
              <span className="text-base font-semibold text-gray-800">JazzCash Details</span>
            </div>
            <div className="bg-yellow-50 border border-yellow-100 rounded-md p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Account Title:</span>
                <span className="text-gray-800 font-semibold">Muhammad Tayyab</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">Account Number:</span>
                <span className="text-gray-800 font-semibold">03074369732</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 font-medium">CNIC:</span>
                <span className="text-gray-800 font-semibold">35404-32637655</span>
              </div>
            </div>
          </div>
        )}
        {/* Payment Instructions */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
            <i className="fas fa-info-circle text-blue-500"></i>
            After Making Payment
          </h4>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4 text-sm space-y-2">
            <p className="text-gray-700 mb-1">
              <span className="font-medium">Email your payment proof to:</span>
              <a href="mailto:support@campus-link.app" className="text-blue-600 hover:underline ml-1">support@campus-link.app</a>
            </p>
            <p className="font-medium text-gray-700 mb-2">Include these details:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1 pl-6 text-left">
              <li>Full name and contact number</li>
              <li>Selected plan (Monthly/Yearly)</li>
              <li>Transaction ID and amount</li>
              <li>University and society name</li>
              <li>Screenshot of payment confirmation</li>
            </ul>
          </div>
        </div>
        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setShowPaymentModal(false)}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            onClick={() => {
              // Handle payment confirmation
              setShowPaymentModal(false);
            }}
          >
            <i className="fas fa-check"></i>
            I've Made Payment
          </button>
        </div>
      </div>
    </motion.div>
  </div>
)}
    {/* Enterprise option */}
    <motion.div className="mt-16 pt-8 border-t border-gray-200" variants={itemVariants}>
      <h4 className="text-xl font-semibold text-gray-700 mb-4">Need more for your campus?</h4>
      <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
        We offer custom enterprise solutions for larger institutions with advanced needs.
      </p>
      <a
  href="#contact"
  className="inline-block px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors duration-300"
>
  Contact Sales
</a>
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
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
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
              <div className="space-y-8 ml-5 md:ml-20 mt-10">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Details</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-envelope text-blue-600"></i>
                      </div>
                      <div>
                        <p className="text-gray-500">Email us at</p>
                        <a href="mailto:support@campus-link.app" className="text-gray-900 font-medium hover:text-blue-600 transition">support@campus-link.app</a>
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
  <form className="space-y-6" onSubmit={handleSendMessage}>
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="Muhammad Tayyab"
        onChange={handleInputChange}
      />
    </div>
    <div>
      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="mu.tayyab001@gmail.com"
        onChange={handleInputChange}
      />
    </div>
    <div>
      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
      <input
        type="text"
        id="subject"
        name="subject"
        value={formData.subject}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="How can we help?"
        onChange={handleInputChange}
      />
    </div>
    <div>
      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
      <textarea
        id="message"
        name="message"
        rows="4"
        value={formData.message}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder="Your message here..."
        onChange={handleInputChange}
      ></textarea>
    </div>
    <motion.button
      type="submit"
      disabled={sending}
      className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      whileHover={!sending ? { scale: 1.02 } : {}}
      whileTap={!sending ? { scale: 0.98 } : {}}
    >
      {sending ? (
        <>
          <i className="fas fa-spinner fa-spin mr-2"></i>
          Sending...
        </>
      ) : (
        "Send Message"
      )}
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
                {[{ text: "Features", link: "/features" },
                  { text: "Pricing", href: "#pricing" },
                  { text: "Updates", link: "/updates" },
                  { text: "Roadmap", link: "/roadmap" }
                ].map((item, i) => (
                  <li key={i}>
                    {item.text === "Pricing" ? (
                      <a href="#pricing" className="text-gray-400 hover:text-white transition">
                        Pricing
                      </a>
                    ) : (
                      <Link to={item.link} className="text-gray-400 hover:text-white transition">
                        {item.text}
                      </Link>
                    )}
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
            <div className="flex space-x-6 mt-4 md:mt-0 mr-16">
              <Link to="/privacy" className="text-gray-400 hover:text-white text-sm transition">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white text-sm transition">
                Terms of Service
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