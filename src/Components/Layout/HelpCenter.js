import React, { useState } from "react";

const HelpCenter = () => {
  const [activeCategory, setActiveCategory] = useState("Getting Started");
  const [feedback, setFeedback] = useState({}); // { 'Getting Started-0': 'yes' | 'no' }
  const [showSupport, setShowSupport] = useState(false);
  const [supportMsg, setSupportMsg] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  const categories = {
    "Getting Started": [
      {
        question: "How do I create an account?",
        answer: "Navigate to our signup page and use your university email to register. You'll receive a verification link to activate your account."
      },
      {
        question: "What browsers are supported?",
        answer: "Campus Link works on Chrome, Firefox, Safari, and Edge. We recommend using the latest version for optimal performance."
      }
    ],
    "Account Management": [
      {
        question: "How to reset my password?",
        answer: "Click 'Forgot Password' on the login page and follow the instructions sent to your registered email."
      }
    ],
    "Troubleshooting": [
      {
        question: "Why can't I access certain features?",
        answer: "Some features require admin permissions. Contact your society administrator or our support team for access."
      }
    ]
  };

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-serif font-medium text-gray-900 mb-4">
            Help <span className="text-blue-700">Center</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions or contact our support team.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <div className="sticky top-6 space-y-1">
              {Object.keys(categories).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium ${
                    activeCategory === category
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <button
                  className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center"
                  onClick={() => setShowSupport(true)}
                >
                  <svg className="w-4 h-4 mr-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  Contact Support
                </button>
                {showSupport && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
                    <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full relative">
                      <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600" onClick={() => { setShowSupport(false); setSupportSent(false); setSupportMsg(""); }}>&times;</button>
                      <h3 className="text-lg font-semibold mb-2 text-blue-700">Contact Support</h3>
                      <p className="text-gray-700 mb-4">Please email us at <a href="mailto:support@campuslink.com" className="text-blue-600 underline">support@campuslink.com</a> or describe your issue below:</p>
                      {supportSent ? (
                        <div className="text-green-600 text-center font-medium mb-4">Your message has been sent! Our team will get back to you soon.</div>
                      ) : (
                        <>
                          <textarea
                            className="w-full border border-gray-300 rounded-md p-2 mb-4"
                            rows={3}
                            placeholder="Describe your issue..."
                            value={supportMsg}
                            onChange={e => setSupportMsg(e.target.value)}
                          />
                          <button
                            className={`w-full py-2 bg-blue-600 text-white rounded-md font-medium ${!supportMsg.trim() ? 'opacity-60 cursor-not-allowed' : ''}`}
                            disabled={!supportMsg.trim()}
                            onClick={() => { setSupportSent(true); setSupportMsg(""); }}
                          >
                            Send
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="md:w-3/4">
            {/* Search bar removed for cleaner UI */}

            <h2 className="text-xl font-medium text-gray-900 mb-6">{activeCategory}</h2>
            
            <div className="space-y-4">
              {categories[activeCategory].map((item, i) => {
                const key = `${activeCategory}-${i}`;
                return (
                  <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
                    <button className="w-full text-left px-6 py-4 bg-gray-50 hover:bg-gray-100 flex justify-between items-center" tabIndex={-1}>
                      <span className="font-medium text-gray-900">{item.question}</span>
                      <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <div className="px-6 py-4 bg-white">
                      <p className="text-gray-600">{item.answer}</p>
                      <div className="mt-4">
                        {feedback[key] ? (
                          <span className="text-green-600 text-sm font-medium">Thank you for your feedback!</span>
                        ) : (
                          <>
                            <span className="text-sm text-gray-700 mr-2">Was this helpful?</span>
                            <button
                              className="text-sm text-blue-600 hover:text-blue-800 font-medium mr-2"
                              onClick={() => setFeedback(f => ({ ...f, [key]: 'yes' }))}
                            >
                              Yes
                            </button>
                            <button
                              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                              onClick={() => setFeedback(f => ({ ...f, [key]: 'no' }))}
                            >
                              No
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;