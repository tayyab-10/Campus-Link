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

export const sendChannelJoinRequest = (channelId) => async (dispatch, getState) => {
  try {
    dispatch({ type: CHANNEL_JOIN_REQUEST_REQUEST });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/channelJoinReq/${channelId}`,
      {},
      config
    );

    dispatch({
      type: CHANNEL_JOIN_REQUEST_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: CHANNEL_JOIN_REQUEST_FAIL,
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
