import React, { useEffect } from "react";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import { Typography } from "@material-ui/core";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getsocietyById, getsocietyBySocietyId } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";
import { message } from "antd";

const ResponseSuccess = () => {
  const navigate=useNavigate();

  const handleHomeClick = () => {
    navigate("/societies");
  };

  return (
    <>
    
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
          <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-xl flex flex-col items-center text-center">
                {/* Confirmation Message */}
            <CheckCircleIcon className="text-green-500 text-6xl mb-4" />
            <Typography className="text-2xl font-bold mb-3 text-gray-800">
              Your response has been submitted successfully!
            </Typography>
            <Typography className="text-gray-600 mb-6 text-base leading-relaxed">
              Thank you for showing interest.
              If your application is shortlisted, you will receive further details regarding the interview via your registered email.
              Please keep an eye on your inbox.
            </Typography>

            {/* Back Button */}
            <button
              type="button"
              onClick={handleHomeClick}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg text-lg font-medium transition-transform transform hover:scale-105"
            >
              Back to Home
            </button>
          </div>
        </div>
    </>
  );
};

export default ResponseSuccess;
