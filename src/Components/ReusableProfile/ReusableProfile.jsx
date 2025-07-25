import React from "react";
import { motion } from "framer-motion";

const ReusableProfile = ({ TopBar, MiddleComp, BottomComp }) => {
  return (
    <motion.div
      className="flex-1 p-4 sm:p-6 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-5xl mx-auto border border-gray-100">
        {TopBar && <TopBar />}
        {MiddleComp && <MiddleComp />}
        {BottomComp && <BottomComp />}
      </div>
    </motion.div>
  );
};

export default ReusableProfile;