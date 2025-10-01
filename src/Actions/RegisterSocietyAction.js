import axios from "axios";
import {
  REGISTER_SOCIETY_REQUEST,
  REGISTER_SOCIETY_REQUEST_SUCCESS,
  REGISTER_SOCIETY_REQUEST_FAIL,
  GET_ALL_SOCIETY_REQUESTS,
  GET_ALL_SOCIETY_REQUESTS_SUCCESS,
  GET_ALL_SOCIETY_REQUESTS_FAIL,
  APPROVE_SOCIETY_REQUEST,
  APPROVE_SOCIETY_REQUEST_SUCCESS,
  APPROVE_SOCIETY_REQUEST_FAIL,
  REJECT_SOCIETY_REQUEST,
  REJECT_SOCIETY_REQUEST_SUCCESS,
  REJECT_SOCIETY_REQUEST_FAIL,
  DELETE_SOCIETY_REQUEST,
  DELETE_SOCIETY_REQUEST_SUCCESS,
  DELETE_SOCIETY_REQUEST_FAIL,
  CLEAR_SOCIETY_ERRORS,
} from "../Constants/SocietyConstants";

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

// Update all axios calls to use BASE_URL
axios.defaults.withCredentials = true;

// 1️⃣ Create Society Request
export const RegisterSocietyRequest = (formdata) => async (dispatch) => {
  try {
    dispatch({ type: REGISTER_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true,
    };

    const { data } = await axios.post(
      `${BASE_URL}/api/Society/createSocietyRequest`,
      formdata,
      config
    );

    dispatch({ type: REGISTER_SOCIETY_REQUEST_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: REGISTER_SOCIETY_REQUEST_FAIL,
      payload: error.response?.data?.error || error.message || error.response?.data?.message || "Failed to register society.",
    });
  }
};

// 2️⃣ Get All Society Requests
export const getAllSocietyRequests = () => async (dispatch) => {
  try {
    dispatch({ type: GET_ALL_SOCIETY_REQUESTS });

    const { data } = await axios.get(
      `${BASE_URL}/api/Society/getAllRequests`,
      { withCredentials: true }
    );

    dispatch({ type: GET_ALL_SOCIETY_REQUESTS_SUCCESS, payload: data.requests });
  } catch (error) {
    dispatch({
      type: GET_ALL_SOCIETY_REQUESTS_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to get all society requests.",
    });
  }
};

// 3️⃣ Approve Request
export const approveSocietyRequest = (id) => async (dispatch) => {
  try {
    dispatch({ type: APPROVE_SOCIETY_REQUEST });

    const { data } = await axios.patch(
      `${BASE_URL}/api/Society/approveSocietyRequset/${id}`,
      {},
      { withCredentials: true }
    );

    dispatch({ type: APPROVE_SOCIETY_REQUEST_SUCCESS, payload: data });

    return data;
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.response?.data?.error || "Failed to approve society request.";

    dispatch({
      type: APPROVE_SOCIETY_REQUEST_FAIL,
      payload: message,
    });

    return { success: false, message };
  }
};

// 4️⃣ Reject Request
export const rejectSocietyRequest = (id) => async (dispatch) => {
  try {
    dispatch({ type: REJECT_SOCIETY_REQUEST });

    const { data } = await axios.delete(
      `${BASE_URL}/api/Society/rejectSocietyRequset/${id}`,
      {},
      { withCredentials: true }
    );

    dispatch({ type: REJECT_SOCIETY_REQUEST_SUCCESS, payload: data });
    return data;
  } catch (error) {
    dispatch({
      type: REJECT_SOCIETY_REQUEST_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to reject society request.",
    });
    return { success: false, message: error.message };
  }
};

// 5️⃣ Delete Request
export const deleteSocietyRequest = (id) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_SOCIETY_REQUEST });

    const { data } = await axios.delete(
      `${BASE_URL}/api/Society/delete/${id}`,
      { withCredentials: true }
    );

    dispatch({ type: DELETE_SOCIETY_REQUEST_SUCCESS, payload: data.message });
  } catch (error) {
    dispatch({
      type: DELETE_SOCIETY_REQUEST_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to delete society request.",
    });
  }
};

// 6️⃣ Clear Errors
export const clearSocietyErrors = () => (dispatch) => {
  dispatch({ type: CLEAR_SOCIETY_ERRORS });
};
