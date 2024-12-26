import axios from "axios";
import {
  CREATE_CHANNEL_REQUEST,
  CREATE_CHANNEL_SUCCESS,
  CREATE_CHANNEL_FAIL,
  GET_CHANNEL_REQUEST,
  GET_CHANNEL_SUCCESS,
  GET_CHANNEL_FAIL,
  CLEAR_ERRORS,
} from "../Constants/ChannelConstants";

const backendUrl = "https://campus-link-hbro.onrender.com";

// Create Society action

axios.defaults.withCredentials = true;

export const createChannel = (societyId, values) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_CHANNEL_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${backendUrl}/api/channels/createChannel/${societyId}`,
      values,
      config
    );
    dispatch({
      type: CREATE_CHANNEL_SUCCESS,
      payload: data.data,
    });
    // Fetch the updated list of channels
    dispatch(getChannels(societyId));
  } catch (error) {
    dispatch({
      type: CREATE_CHANNEL_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};

export const getChannels = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_CHANNEL_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${backendUrl}/api/channels/getAllChannels/${societyId}`,
      config
    );
    console.log(data);
    dispatch({
      type: GET_CHANNEL_SUCCESS,
      payload: data.data,
    });
    return data.data;
  } catch (error) {
    dispatch({
      type: GET_CHANNEL_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};

export const getuserRegisteredEvent = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_CHANNEL_REQUEST });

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
      type: GET_CHANNEL_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_CHANNEL_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};
