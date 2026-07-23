import axios from "axios";
import {
  GET_ALL_SOCIETY_RESPONSES_FAIL,
  GET_ALL_SOCIETY_RESPONSES_REQUEST,
  GET_ALL_SOCIETY_RESPONSES_SUCCESS,
  GET_USER_FORM_RESPONSE_FAIL,
  GET_USER_FORM_RESPONSE_REQUEST,
  GET_USER_FORM_RESPONSE_SUCCESS,
  SAVE_RESPONSE_FAIL,
  SAVE_RESPONSE_REQUEST,
  SAVE_RESPONSE_SUCCESS,
  UPDATE_USER_RESPONSE_STATUS_FAIL,
  UPDATE_USER_RESPONSE_STATUS_REQUEST,
  UPDATE_USER_RESPONSE_STATUS_SUCCESS,
} from "../Constants/ResponseConstants";
import {
  GET_ALL_FORM_FAIL,
  GET_ALL_FORM_REQUEST,
  GET_ALL_FORM_SUCCESS,
} from "../Constants/Formconstants";

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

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
      `${BASE_URL}/api/responses/userResponse/${formId}`,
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
          : error.message || "Failed to save form response.",
    });
  }
};

export const GetAllForms = () => async (dispatch) => {
  try {
    dispatch({ type: GET_ALL_FORM_REQUEST });

    const { data } = await axios.get(
      `${BASE_URL}/api/responses/getAllUserResponses`
    );

    dispatch({
      type: GET_ALL_FORM_SUCCESS,
      payload: data.forms,
    });
  } catch (error) {
    dispatch({
      type: GET_ALL_FORM_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message || "Failed to load forms.",
    });
  }
};

export const GetSingleSocietyResponses = (formId) => async (dispatch) => {
  try {
    dispatch({ type: GET_ALL_SOCIETY_RESPONSES_REQUEST });

    const { data } = await axios.post(
      `${BASE_URL}/api/responses/getAllResponses/${formId}`
    );

    dispatch({
      type: GET_ALL_SOCIETY_RESPONSES_SUCCESS,
      payload: data.forms,
    });
  } catch (error) {
    dispatch({
      type: GET_ALL_SOCIETY_RESPONSES_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message || "Failed to load society responses.",
    });
  }
};

export const getUserFormResponse = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_FORM_RESPONSE_REQUEST });

    const { data } = await axios.get(
      `${BASE_URL}/api/responses/getUserResponses/${userId}`
    );

    dispatch({
      type: GET_USER_FORM_RESPONSE_SUCCESS,
      payload: data.forms,
    });
  } catch (error) {
    dispatch({
      type: GET_USER_FORM_RESPONSE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message || "Failed to load user form responses.",
    });
  }
};

export const UpdateUserResponseStatus =
  (userId, formId, status) => async (dispatch) => {
    try {
      dispatch({ type: UPDATE_USER_RESPONSE_STATUS_REQUEST });
      const { data } = await axios.put(
        `${BASE_URL}/api/responses/processUserResponse/${userId}/${formId}`,
        { status }
      );

      dispatch({
        type: UPDATE_USER_RESPONSE_STATUS_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_USER_RESPONSE_STATUS_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message || "Failed to update user response status.",
      });
    }
  };
