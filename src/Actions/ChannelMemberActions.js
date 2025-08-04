import axios from "axios";
import {
  JOIN_CHANNEL_REQUEST,
  JOIN_CHANNEL_SUCCESS,
  JOIN_CHANNEL_FAIL,
  GET_CHANNEL_MEMBERS_REQUEST,
  GET_CHANNEL_MEMBERS_SUCCESS,
  GET_CHANNEL_MEMBERS_FAIL,
  LEAVE_CHANNEL_REQUEST,
  LEAVE_CHANNEL_SUCCESS,
  LEAVE_CHANNEL_FAIL,
  CHANNEL_JOIN_REQUEST_REQUEST,
  CHANNEL_JOIN_REQUEST_SUCCESS,
  CHANNEL_JOIN_REQUEST_FAIL,
  GET_CHANNEL_JOIN_REQUESTS_REQUEST,
  GET_CHANNEL_JOIN_REQUESTS_SUCCESS,
  GET_CHANNEL_JOIN_REQUESTS_FAIL,
  APPROVE_JOIN_REQUEST_REQUEST,
  APPROVE_JOIN_REQUEST_SUCCESS,
  APPROVE_JOIN_REQUEST_FAIL,
  REJECT_JOIN_REQUEST_REQUEST,
  REJECT_JOIN_REQUEST_SUCCESS,
  REJECT_JOIN_REQUEST_FAIL,
} from "../Constants/ChannelMemberConstants";

export const joinChannel = (channelId, userId) => async (dispatch) => {
  try {
    dispatch({ type: JOIN_CHANNEL_REQUEST });

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelMember/join`,
      { channelId, userId },
      { withCredentials: true }
    );

    dispatch({
      type: JOIN_CHANNEL_SUCCESS,
      payload: data.data,
    });
  } catch (error) {
    dispatch({
      type: JOIN_CHANNEL_FAIL,
      payload: error.response?.data?.message || "Failed to join channel",
    });
  }
};

export const sendChannelJoinRequest = (channelId, userId) => async (dispatch) => {
  try {
    dispatch({ type: CHANNEL_JOIN_REQUEST_REQUEST });


    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelJoinReq/${channelId}`,
      { userId }, // Pass userId in body
      { withCredentials: true }
    );


    dispatch({
      type: CHANNEL_JOIN_REQUEST_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    console.error("Join request error:", error.response?.data || error.message);

    dispatch({
      type: CHANNEL_JOIN_REQUEST_FAIL,
      payload: error.response?.data?.message || "Failed to send join request",
    });
  }
};

export const getChannelJoinRequests = (channelId) => async (dispatch) => {
  try { 
    dispatch({ type: GET_CHANNEL_JOIN_REQUESTS_REQUEST });
    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelJoinReq/${channelId}`,
      { withCredentials: true }
    );
    dispatch({
      type: GET_CHANNEL_JOIN_REQUESTS_SUCCESS,
      payload: data.data, // Assuming data contains the join requests
    });
  } catch (error) {
    dispatch({
      type: GET_CHANNEL_JOIN_REQUESTS_FAIL,
      payload: error.response?.data?.message || "Failed to fetch join requests",
    });
  }
};

export const approveJoinRequest = (requestId) => async (dispatch) => {
  try {
    dispatch({ type: APPROVE_JOIN_REQUEST_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    };

    const { data } = await axios.put(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelJoinReq/${requestId}`,
      {}, // assuming no body required
      config
    );

    dispatch({
      type: APPROVE_JOIN_REQUEST_SUCCESS,
      payload: data.data, // return updated request
    });
  } catch (error) {
    dispatch({
      type: APPROVE_JOIN_REQUEST_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const rejectJoinRequest = (requestId) => async (dispatch) => {
  try {
    dispatch({ type: REJECT_JOIN_REQUEST_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    };

    const { data } = await axios.delete(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelJoinReq/${requestId}`,
      {}, // assuming no body required
      config
    );

    dispatch({
      type: REJECT_JOIN_REQUEST_SUCCESS,
      payload: data.data
    });
  } catch (error) {
    dispatch({
      type: REJECT_JOIN_REQUEST_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};



export const getChannelMembers = (channelId) => async (dispatch) => {
  try {
    dispatch({ type: GET_CHANNEL_MEMBERS_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/channel/members/${channelId}`,
      { withCredentials: true }
    );

    dispatch({
      type: GET_CHANNEL_MEMBERS_SUCCESS,
      payload: data.data,
    });
  } catch (error) {
    dispatch({
      type: GET_CHANNEL_MEMBERS_FAIL,
      payload: error.response?.data?.message || "Failed to fetch members",
    });
  }
};

export const leaveChannel = (channelId, userId) => async (dispatch) => {
  try {
    dispatch({ type: LEAVE_CHANNEL_REQUEST });

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/channel/leave`,
      { channelId, userId },
      { withCredentials: true }
    );

    dispatch({
      type: LEAVE_CHANNEL_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: LEAVE_CHANNEL_FAIL,
      payload: error.response?.data?.message || "Failed to leave channel",
    });
  }
};
