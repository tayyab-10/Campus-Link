import React from "react";

const ReusableProfile = ({ TopBar, MiddleComp, BottomComp }) => {
  return (
    <div className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md w-full max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto">
        {TopBar && <TopBar />}
        {MiddleComp && <MiddleComp />}
        {BottomComp && <BottomComp />}
      </div>
    </div>
  );
};

export default ReusableProfile;