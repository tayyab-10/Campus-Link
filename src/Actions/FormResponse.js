import axios from "axios";
import { SAVE_RESPONSE_FAIL, SAVE_RESPONSE_REQUEST, SAVE_RESPONSE_SUCCESS } from "../Constants/ResponseConstants";
import { GET_ALL_FORM_FAIL, GET_ALL_FORM_REQUEST, GET_ALL_FORM_SUCCESS } from "../Constants/Formconstants";

const backendUrl = "https://campus-link-hbro.onrender.com";


axios.defaults.withCredentials = true;
export const saveFormResponse = (formId, responses) => async (dispatch) => {
  try {
    dispatch({ type: SAVE_RESPONSE_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true, // This is useful for cookies and session management
      credentials: "include",
    };

    // Ensure the payload is correctly formatted
    const { data } = await axios.post(
      `${backendUrl}/api/responses/userResponse/${formId}`,
      { responses }, // Changed from 'Responses' to 'responses'
      config
    );

    dispatch({
      type: SAVE_RESPONSE_SUCCESS,
      payload: data.form, // Ensure this is the correct data structure
    });
  } catch (error) {
    dispatch({
      type: SAVE_RESPONSE_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};

export const GetAllForms = () => async (dispatch) => {
  try {
    dispatch({ type:  GET_ALL_FORM_REQUEST});
    
    const { data } = await axios.get(`${backendUrl}/api/responses/getAllResponses`);
    
    dispatch({
      type: GET_ALL_FORM_SUCCESS,
      payload: data.forms,
    });
  } catch (error) {
    dispatch({
      type: GET_ALL_FORM_FAIL,
      payload: error.response && error.response.data.message 
        ? error.response.data.message 
        : error.message,
    });
  }
};
