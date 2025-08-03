import React, { useEffect } from "react";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import { Typography } from "@material-ui/core";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useAlert } from "react-alert";
import { getsocietyById } from "../../Actions/societyactions";
import Loader from "../Loader/Loader";

const ResponseSuccess = () => {
  const { formId } = useParams();
  const dispatch = useDispatch();
  const alert = useAlert();

  const { error, loading, society } = useSelector((state) => state.SingleSocietyReducer);

  useEffect(() => {
    if (error) {
      alert.error(error);
    }
    dispatch(getsocietyById(formId));
  }, [dispatch, alert, error, formId]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
          <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-xl flex flex-col items-center text-center">
            
            {/* Society Banner */}
            {society && (
              <div className="w-full">
                <img
                  src={society.picture}
                  alt={society.name}
                  className="w-80 h-32 object-cover mx-auto mb-4 rounded-md"
                />
                <Typography variant="h5" className="font-semibold text-gray-700 mb-2">
                  {society.name}
                </Typography>
                <div className="flex justify-center space-x-4 mb-4">
                  {society.social_links &&
                    society.social_links.map((link) => (
                      <a
                        key={link._id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-gray-500 hover:scale-110 transition ${
                          link.name === "Facebook"
                            ? "hover:text-blue-600"
                            : link.name === "Twitter"
                            ? "hover:text-blue-400"
                            : link.name === "Linkedin"
                            ? "hover:text-blue-700"
                            : link.name === "Instagram"
                            ? "hover:text-pink-500"
                            : ""
                        }`}
                      >
                        <i className={`fab fa-${link.name.toLowerCase()} text-xl`}></i>
                      </a>
                    ))}
                </div>
              </div>
            )}

            {/* Confirmation Message */}
            <CheckCircleIcon className="text-green-500 text-6xl mb-4" />
            <Typography className="text-2xl font-bold mb-3 text-gray-800">
              Your response has been submitted successfully!
            </Typography>
            <Typography className="text-gray-600 mb-6 text-base leading-relaxed">
              Thank you for showing interest in <span className="font-medium text-blue-700">{society?.name}</span>.
              If your application is shortlisted, you will receive further details regarding the interview via your registered email.
              Please keep an eye on your inbox.
            </Typography>

            {/* Back Button */}
            <Link
              to="/"
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg text-lg font-medium transition-transform transform hover:scale-105"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default ResponseSuccess;
