import axios from "axios";
import {
  CREATE_EVENT_FAIL,
  CREATE_EVENT_REQUEST,
  CREATE_EVENT_SUCCESS,
  DELETE_EVENT_FAIL,
  DELETE_EVENT_REQUEST,
  DELETE_EVENT_SUCCESS,
  EVENTS_ATTENDED_FAIL,
  EVENTS_ATTENDED_REQUEST,
  EVENTS_ATTENDED_SUCCESS,
  EVENTS_PER_YEAR_FAIL,
  EVENTS_PER_YEAR_REQUEST,
  EVENTS_PER_YEAR_SUCCESS,
  FEEDBACK_EVENT_REQUEST,
  FEEDBACK_EVENT_SUCCESS,
  GET_ALL_SOCIETY_EVENT_FAIL,
  GET_ALL_SOCIETY_EVENT_REQUEST,
  GET_ALL_SOCIETY_EVENT_SUCCESS,
  GET_EVENT_BY_ID_FAIL,
  GET_EVENT_BY_ID_REQUEST,
  GET_EVENT_BY_ID_SUCCESS,
  GET_EVENT_FAIL,
  GET_EVENT_REQUEST,
  GET_EVENT_SUCCESS,
  REGISTER_EVENT_FAIL,
  REGISTER_EVENT_REQUEST,
  REGISTER_EVENT_SUCCESS,
  UPDATE_EVENT_FAIL,
  UPDATE_EVENT_REQUEST,
  UPDATE_EVENT_SUCCESS,
} from "../Constants/EventConstants";

// Create Society action

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;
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
      `${BASE_URL}/api/events/createEvent/${societyId}`,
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
          : error.message || "Failed to create event." // Fallback to a generic error message
    });
  }
};

export const getEventbyId = (eventId) => async (dispatch) => {
  try {
    dispatch({ type: GET_EVENT_BY_ID_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${BASE_URL}/api/events/${eventId}`,
      config
    );

    dispatch({
      type: GET_EVENT_BY_ID_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_EVENT_BY_ID_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message || "Failed to load event.",
    });
  }
}
export const updateEvent = (eventId, formData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_EVENT_REQUEST });

    const config = {
      withCredentials: true,
      credentials: "include"
    };

    const { data } = await axios.patch(
      `${BASE_URL}/api/events/updateEvent/${eventId}`,
      formData,
      config
    );

    dispatch({
      type: UPDATE_EVENT_SUCCESS,
      payload: data,
    });

    return data; // Return the response data
  } catch (error) {
    const errorPayload = error.response?.data?.error ||
      error.response?.data?.message ||
      error.message || "Failed to update event.";

    dispatch({
      type: UPDATE_EVENT_FAIL,
      payload: errorPayload,
    });

    throw new Error(errorPayload); // Throw error for proper handling
  }
};

export const deleteEvent = (eventId) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_EVENT_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    await axios.delete(
      `${BASE_URL}/api/events/${eventId}`,
      config
    );

    dispatch({
      type: DELETE_EVENT_SUCCESS,
      payload: eventId,
    });
  } catch (error) {
    dispatch({
      type: DELETE_EVENT_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message || "Failed to delete event.",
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
      `${BASE_URL}/api/events/getUserRegisteredSocietyEvents/${userId}`,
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
          : error.message || "Failed to load events.",
    });
  }
};

export const getAllSocietyEvents = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_ALL_SOCIETY_EVENT_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${BASE_URL}/api/events/getEventsForSociety/${societyId}`,
      config
    );

    dispatch({
      type: GET_ALL_SOCIETY_EVENT_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_ALL_SOCIETY_EVENT_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message || "Failed to load events.",
    });
  }
};

export const RegisterEvent = (eventId, formData) => async (dispatch) => {
  try {
    dispatch({ type: REGISTER_EVENT_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${BASE_URL}/api/events/registerEvent/${eventId}`,
      formData,
      config
    );

    dispatch({
      type: REGISTER_EVENT_SUCCESS,
      payload: data,
    });

    return data; // Return the response payload
  } catch (error) {
    const errorMessage =
      error.response && error.response.data
        ? error.response.data.error
        : error.message || "Failed to register for event.";

    dispatch({
      type: REGISTER_EVENT_FAIL,
      payload: errorMessage,
    });

    throw new Error(errorMessage); // Throw the error for proper handling
  }
};

export const EventFeedback = (eventId, userId) => async (dispatch) => {
  try {
    dispatch({ type: FEEDBACK_EVENT_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    const { data } = await axios.post(
      `${BASE_URL}/api/events/giveFeedback/${eventId}`,
      { userId },
      config
    );

    dispatch({
      type: FEEDBACK_EVENT_SUCCESS,
      payload: data.event,
    });
  } catch (error) {
    dispatch({
      type: REGISTER_EVENT_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message || "Failed to give feedback.",
    });
  }
};

export const getEventsPerYear = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: EVENTS_PER_YEAR_REQUEST });

    const { data } = await axios.get(
      `${BASE_URL}/api/events/events-per-year/${societyId}`
    );

    dispatch({
      type: EVENTS_PER_YEAR_SUCCESS,
      payload: data.eventsbyyear,
    });
  } catch (error) {
    dispatch({
      type: EVENTS_PER_YEAR_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message || "Failed to load events.",
    });
  }
};

export const getEventsAttendedPerSociety = () => async (dispatch) => {
  try {
    dispatch({ type: EVENTS_ATTENDED_REQUEST });

    const { data } = await axios.get(
      `${BASE_URL}/api/events/eventsAttended-per-year`
    );

    dispatch({
      type: EVENTS_ATTENDED_SUCCESS,
      payload: data.societies,
    });
  } catch (error) {
    dispatch({
      type: EVENTS_ATTENDED_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message || "Failed to load events.",
    });
  }
};
