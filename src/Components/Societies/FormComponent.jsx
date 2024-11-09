import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, fetchFormById } from '../../Actions/formActions';
import { useAlert } from 'react-alert';
import Loader from '../Loader/Loader';
import { useNavigate, useParams } from 'react-router-dom';
import { saveFormResponse } from '../../Actions/FormResponse';

const FormComponent = () => {

  const dispatch = useDispatch();
  const alert = useAlert();
  const { formId } = useParams();
  const navigate = useNavigate();
  const [responses, setResponses] = useState({});

  const formDetails = useSelector((state) => state.GetForm);
  const { loading, error, form } = formDetails;
  
  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearError());
    }
    console.log("The form ID is ",formId)
    dispatch(fetchFormById(formId));
  }, [dispatch, formId, error]);


  const handleInputChange = (e, fieldName) => {
    setResponses({
      ...responses,
      [fieldName]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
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
          <h1 className="text-3xl font-bold mb-2">{form.societyName} Induction Form</h1>
          <h2 className="text-xl text-gray-600 mb-4">{form.universityName}</h2>
          <p className="text-gray-700 max-w-lg">{form.description}</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {form.fields.map((field, index) => (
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
