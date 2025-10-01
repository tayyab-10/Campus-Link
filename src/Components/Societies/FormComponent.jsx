import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearError, fetchFormById } from "../../Actions/formActions";
import { useAlert } from "react-alert";
import Loader from "../Loader/Loader";
import { useNavigate, useParams } from "react-router-dom";
import {
  GetSingleSocietyResponses,
  saveFormResponse,
} from "../../Actions/FormResponse";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { message } from "antd";

const FormComponent = () => {
  const dispatch = useDispatch();
  const { formId } = useParams();
  const navigate = useNavigate();
  // Selectors must come first so user/form are available for all code below
  const formDetails = useSelector((state) => state.GetForm);
  const { loading, error, form } = formDetails;
  const { user } = useSelector((state) => state.User);
  const { forms } = useSelector((state) => state.GetFormResponsesByFormId);
  // Use an object to track responses by fieldId for uniqueness
  const [responses, setResponses] = useState({});

  // Helper to get default value for name/email fields
  const getDefaultValue = (field) => {
    if (!user) return '';
    const label = field.fieldLabel?.toLowerCase() || '';
    if (label.includes('name')) return user.name || '';
    if (label.includes('email')) return user.email || '';
    return '';
  };

  // Pre-fill responses with default name/email values when form or user changes
  useEffect(() => {
    if (!form || !user) return;
    const newResponses = { ...responses };
    form.fields?.forEach((field) => {
      const label = field.fieldLabel?.toLowerCase() || '';
      if ((label.includes('name') || label.includes('email')) && !newResponses[field._id]) {
        newResponses[field._id] = {
          fieldLabel: field.fieldLabel,
          value: getDefaultValue(field)
        };
      }
    });
    setResponses(newResponses);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, user]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }

    dispatch(fetchFormById(formId));
    // dispatch(GetSingleSocietyResponses(formId));
  }, [dispatch, formId, error, alert]);

  useEffect(() => {}, [form]);

  // Change function signature to accept fieldId
  const handleInputChange = (e, fieldId, fieldLabel) => {
    const value = e.target.value;
    setResponses((prevResponses) => ({
      ...prevResponses,
      [fieldId]: { fieldLabel, value }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const alreadySubmitted = forms?.some(
      (response) => response.userId === user?._id && response.formId === formId
    );

    if (alreadySubmitted) {
      message.warning("You have already submitted this form.");
      return;
    }


    // Ensure name/email fields are included in responses before submit
    const filledResponses = { ...responses };
    form?.fields?.forEach((field) => {
      const label = field.fieldLabel?.toLowerCase() || '';
      if ((label.includes('name') || label.includes('email')) && !filledResponses[field._id]) {
        filledResponses[field._id] = {
          fieldLabel: field.fieldLabel,
          value: getDefaultValue(field)
        };
      }
    });
    // Convert responses object to array of { fieldLabel, value }
    const responseArray = Object.values(filledResponses);

    try {
      await dispatch(saveFormResponse(formId, responseArray));
      message.success("Form submitted successfully");
      navigate(`/${formId}/success`);
    } catch (error) {
      // Show error from backend if available, else generic error
      if (error && error.message) {
        message.error(error.message);
      } else if (error && error.response && error.response.data && error.response.data.message) {
        message.error(error.response.data.message);
      } else {
        message.error("Failed to submit the form");
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    form && (
      <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg">
        <div className="flex flex-col items-center text-center mb-8">
          <img
            src={form?.societybanner?.url}
            alt="Form"
            className="w-24 h-24 rounded-full mb-4"
          />
          <h1 className="text-3xl font-bold mb-2">
            {form.societyName} Induction Form
          </h1>
          <h2 className="text-xl text-gray-600 mb-4">{form.universityName}</h2>
          <p className="text-gray-700 max-w-lg">{form.description}</p>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mt-4">
            {form?.socialLinks?.map((link, index) => {
              if (!link) return null;

              let platformName = "globe";
              if (link.includes("facebook")) platformName = "facebook";
              else if (link.includes("twitter")) platformName = "twitter";
              else if (link.includes("instagram")) platformName = "instagram";
              else if (link.includes("linkedin")) platformName = "linkedin";
              else if (link.includes("youtube")) platformName = "youtube";

              return (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-500 transition-transform duration-300 transform hover:scale-110"
                >
                  <i className={`fab fa-${platformName} text-3xl`}></i>
                </a>
              );
            })}
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {form?.fields?.map((field, index) => {
            const isNameField = field.fieldLabel?.toLowerCase().includes('name');
            const isEmailField = field.fieldLabel?.toLowerCase().includes('email');
            const defaultValue = getDefaultValue(field);
            return (
              <div key={field._id || index} className="flex flex-col mb-4">
                <label className="text-gray-600 mb-2">{field.fieldLabel}</label>
                {field.fieldType === "radio" ? (
                  <div className="space-y-2">
                    {Array.isArray(field.options) &&
                    field.options.length > 0 ? (
                      field.options.map((option, optIndex) => (
                        <div key={optIndex} className="flex items-center">
                          <input
                            type="radio"
                            name={field._id || `radio-${index}`}
                            value={option}
                            onChange={(e) => handleInputChange(e, field._id, field.fieldLabel)}
                            className="form-radio h-4 w-4 text-indigo-600"
                            required={field.required}
                          />
                          <span className="ml-2 text-gray-700">{option}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500">No team options available</p>
                    )}
                  </div>
                ) : (
                  <input
                    type={field.fieldType}
                    name={field._id}
                    className="border border-gray-300 rounded-md px-4 py-2"
                    placeholder={field.fieldName}
                    onChange={(e) => handleInputChange(e, field._id, field.fieldLabel)}
                    required={field.required}
                    value={
                      (isNameField || isEmailField)
                        ? (responses[field._id]?.value ?? defaultValue)
                        : (responses[field._id]?.value ?? '')
                    }
                    readOnly={isNameField || isEmailField}
                  />
                )}
              </div>
            );
          })}
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Submit
          </button>
        </form>
      </div>
    )
  );
};

export default FormComponent;
