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
  console.log('The name of the society is',society)
  
  useEffect(() => {
    if (error) {
      alert.error(error);
    }
    dispatch(getsocietyById(formId));
  }, [dispatch, alert, error]);
  

  return (
    <>
      {loading ? (
        <Loader />
      ) : society ? (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
          <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg flex flex-col items-center">
            <CheckCircleIcon className="text-green-500 text-6xl mb-4" />
            <Typography className="text-2xl font-bold mb-4 text-gray-800">
              Your response has been recorded successfully!
            </Typography>

            {society && (
              <div className="bg-gray-50 p-6 rounded-lg shadow-md w-full text-center">
                <img
                  src={society.picture}
                  alt={society.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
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
                        className={`text-gray-500 transition-transform transform hover:scale-110 ${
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

            <Link
              to="/"
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg text-lg font-medium transition-transform transform hover:scale-105"
            >
              Back
            </Link>
          </div>
        </div>
      ):(<p>No data available</p>
      )}
    </>
  );
};

export default ResponseSuccess;
