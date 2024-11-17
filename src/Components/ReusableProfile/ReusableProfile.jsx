import React from "react";

const ReusableProfile = ({ TopBar, MiddleComp, BottomComp }) => {
  return (
    <div className="flex-1 p-8">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-6xl mx-auto">
        {TopBar && <TopBar />}
        {MiddleComp && <MiddleComp />}
        {BottomComp && <BottomComp />}
      </div>
    </div>
  );
};

export default ReusableProfile;
