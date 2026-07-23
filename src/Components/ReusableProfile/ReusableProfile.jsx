import React from "react";
import { motion } from "framer-motion";

const ReusableProfile = ({ TopBar, MiddleComp, BottomComp }) => {
  return (
    <motion.div
      className="flex-1 p-0 sm:p-0 md:p-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {TopBar && <TopBar />}
      {MiddleComp && <MiddleComp />}
      {BottomComp && <BottomComp />}
    </motion.div>
  );
};

export default ReusableProfile;