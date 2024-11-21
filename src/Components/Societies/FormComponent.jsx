import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, fetchFormById } from '../../Actions/formActions';
import { useAlert } from 'react-alert';
import Loader from '../Loader/Loader';
import { useNavigate, useParams } from 'react-router-dom';
import { saveFormResponse } from '../../Actions/FormResponse';
import '@fortawesome/fontawesome-free/css/all.min.css';
import tempimg from '../../Assets/Images/download.png';

const FormComponent = () => {
  const dispatch = useDispatch();
  const alert = useAlert();
  const { formId } = useParams();
  const navigate = useNavigate();
  const [responses, setResponses] = useState([]);  // Changed to an array

  const formDetails = useSelector((state) => state.GetForm);
  const { loading, error, form } = formDetails;

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearError());
    }
    console.log("The form ID is ", formId);
    dispatch(fetchFormById(formId));
  }, [dispatch, formId, error]);

  const handleInputChange = (e, fieldName) => {
    const value = e.target.value;

    // Check if the response for the field already exists
    setResponses((prevResponses) => {
      // Update the response for the field or add a new one
      const updatedResponses = prevResponses.filter((response) => response.fieldName !== fieldName);
      updatedResponses.push({ fieldName, value });
      return updatedResponses;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send the array of responses to the backend
      await dispatch(saveFormResponse(formId, responses));
      alert.success('Form submitted successfully');
      navigate(`/forms/${formId}/success`);
    } catch (error) {
      alert.error('Failed to submit the form');
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    form && (
      <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg">
        <div className="flex flex-col items-center text-center mb-8">
          <img src={tempimg} alt="Form" className="w-24 h-24 rounded-full mb-4" />
          <h1 className="text-3xl font-bold mb-2">{form.societyName} Induction Form</h1>
          <h2 className="text-xl text-gray-600 mb-4">{form.universityName}</h2>
          <p className="text-gray-700 max-w-lg">{form.description}</p>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mt-4">
            {form?.socialLinks?.map((link, index) => {
              if (!link) return null;

              // Infer the platform name from the URL
              let platformName = "globe"; // Default icon for generic links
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
          {form?.fields?.map((field, index) => (
            <div key={index} className="flex flex-col mb-4">
              <label className="text-gray-600 mb-2">{field.fieldLabel}</label>
              <input
                type={field.fieldType}
                name={field.fieldName}
                className="border border-gray-300 rounded-md px-4 py-2"
                placeholder={field.fieldLabel}
                onChange={(e) => handleInputChange(e, field.fieldName)}
                required
              />
            </div>
          ))}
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
