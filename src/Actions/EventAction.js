import axios from "axios";
import { CREATE_EVENT_FAIL, CREATE_EVENT_REQUEST, CREATE_EVENT_SUCCESS, GET_EVENT_FAIL, GET_EVENT_REQUEST, GET_EVENT_SUCCESS } from "../Constants/EventConstants";


const backendUrl = "https://campus-link-hbro.onrender.com";

// Create Society action

axios.defaults.withCredentials = true;

export const createEvent = (societyId, formData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_EVENT_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${backendUrl}/api/events/createEvent/${societyId}`,
      formData, 
      config
    );

    dispatch({
      type: CREATE_EVENT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: CREATE_EVENT_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error // Handle specific error messages from backend
          : error.message, // Fallback to a generic error message
    });
  }
};


export const getuserRegisteredEvent = (userId) => async (dispatch) => {
    try {
      dispatch({ type: GET_EVENT_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.get(
        `${backendUrl}/api/events/getUserRegisteredSocietyEvents/${userId}`,
         config
      );
  
      dispatch({
        type: GET_EVENT_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: GET_EVENT_FAIL,
        payload:
          error.response && error.response.data
            ? error.response.data.error
            : error.message,
      });
    }
  };