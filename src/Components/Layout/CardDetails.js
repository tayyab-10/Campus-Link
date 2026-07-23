
import React, { useState } from "react";
import { motion } from "framer-motion";

const paymentOptions = [
  { key: "jazzcash", label: "Jazzcash" },
  { key: "bank", label: "Bank Transfer" },
];

const CardDetails = () => {
  const [activeTab, setActiveTab] = useState("bank");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <motion.div
        className="w-full max-w-lg bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-800 text-white relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="flex gap-2 mb-6">
          {paymentOptions.map(opt => (
            <button
              key={opt.key}
              className={`px-6 py-2 rounded-lg font-semibold focus:outline-none transition-all duration-200 ${activeTab === opt.key ? "bg-purple-500 text-white" : "bg-gray-800 text-gray-300"}`}
              onClick={() => setActiveTab(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {activeTab === "bank" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-purple-400 text-2xl">
                <i className="fas fa-money-check-alt"></i>
              </span>
              <h2 className="text-xl font-bold">Bank Transfer Instructions</h2>
            </div>
            <p className="mb-4 text-gray-300">To complete your payment via Bank Transfer, please transfer the applicable amount to the account below:</p>
            <div className="bg-gray-800 rounded-lg p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-200">Bank Name</span>
                <span className="text-gray-300">Faysal Bank</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-200">Account Title</span>
                <span className="text-gray-300">CODXPERTS SOLUTIONS PVT LTD</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-200">Account Number</span>
                <span className="text-gray-300">3549301000011753</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "jazzcash" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-400 text-2xl">
                <i className="fas fa-mobile-alt"></i>
              </span>
              <h2 className="text-xl font-bold">Jazzcash Payment Instructions</h2>
            </div>
            <p className="mb-4 text-gray-300">To complete your payment via Jazzcash, please transfer the applicable amount to the account below:</p>
            <div className="bg-gray-800 rounded-lg p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-200">Account Title</span>
                <span className="text-gray-300">[Your Jazzcash Account Title]</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-200">Account Number</span>
                <span className="text-gray-300">[Your Jazzcash Account Number]</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-gray-700 pt-4">
          <h3 className="text-lg font-semibold mb-2 text-purple-300">After Transferring Payment</h3>
          <p className="text-gray-300 mb-2">Please email your proof of payment (e.g., screenshot or transaction receipt) to <span className="text-purple-400 font-semibold">payments@digilawyer.org</span>.</p>
          <p className="text-gray-300 mb-2">Include the following details:</p>
          <ul className="list-disc list-inside text-gray-300">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Plan (e.g., Pro – Monthly / Annual / Enterprise)</li>
            <li>Phone Number</li>
            <li>Society Name</li>
            <li>University name</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

export default CardDetails;
