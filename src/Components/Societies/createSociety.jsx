import React, { useEffect } from "react";
import ReusableForm from "../ReusableForm/ReusableForm";
import { useDispatch, useSelector } from "react-redux";
import { clearError, createSociety } from "../../Actions/societyactions";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader/Loader";
import { message } from "antd";

const SocietyForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, loading, isAuthenticated, newSociety } = useSelector(
    (state) => state.CreateSociety
  );

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }

    if (isAuthenticated) {
      message.success("Society Created Successfully");
      navigate("society/:id");
    }
  }, [dispatch, message, navigate, isAuthenticated]);
  const inputs = [
    {
      name: "name",
      placeholder: "Society Name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      placeholder: "Email",
      type: "email",
      required: true,
    },
    {
      name: "description",
      placeholder: "Description",
      type: "text",
      required: true,
    },
    {
      name: "social_links",
      placeholder: "Social Links (JSON format)",
      type: "text",
      required: false,
    },
    {
      name: "picture",
      type: "upload",
      required: true,
      placeholder: "Society Picture",
    },
    {
      name: "banner",
      type: "upload",
      required: true,
      placeholder: "Society Banner",
    },
  ];

  // Function to handle form submission
  const onSubmit = async (data) => {
    // Dispatch the create society action with form data
    await dispatch(createSociety(data));

    // navigate("/")
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
          <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-md">
            <h1 className="text-2xl font-semibold text-center mb-4">
              Create a New Society
            </h1>
            <ReusableForm
              inputs={inputs}
              butttonTxt="Create Society"
              onSubmit={onSubmit}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SocietyForm;
