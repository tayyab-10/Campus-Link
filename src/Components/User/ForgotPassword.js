import React, { useState, useEffect } from "react";
import Loader from "../Loader/Loader";
import { useDispatch, useSelector } from "react-redux";
import { clearError, forgotPassword } from "../../Actions/userActions";
import MetaData from "../Layout/MetaData";
import { MailOutlineOutlined } from "@mui/icons-material";
import { message } from "antd";

const ForgotPassword = () => {
  const dispatch = useDispatch();

  const { error, message: BackendMessage, loading } = useSelector((state) => state.forgotpassword);

  const [email, setEmail] = useState("");

  const forgotPasswordSubmit = (e) => {
    e.preventDefault();

    const myForm = new FormData();
    myForm.set("email", email);
    dispatch(forgotPassword(myForm));
  };

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
    if (BackendMessage) {
      message.success(BackendMessage);
    }
  }, [dispatch, error, BackendMessage]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <MetaData title="Forgot Password" />
          <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-800">
                  Forgot Password
                </h2>
                <p className="text-gray-500 mt-2 text-sm">
                  Enter your email to receive a password reset link
                </p>
              </div>

              <form onSubmit={forgotPasswordSubmit} className="space-y-6">
                {/* Email Input */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MailOutlineOutlined className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="Email address"
                    required
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Send Reset Link
                </button>
              </form>

              <div className="text-center mt-6">
                <p className="text-xs text-gray-500">
                  You'll receive an email with instructions to reset your password
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ForgotPassword;