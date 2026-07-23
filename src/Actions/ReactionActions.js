import axios from 'axios';
import {
  ADD_REACTION_REQUEST,
  ADD_REACTION_SUCCESS,
  ADD_REACTION_FAIL,
  REMOVE_REACTION_REQUEST,
  REMOVE_REACTION_SUCCESS,
  REMOVE_REACTION_FAIL,
  FETCH_REACTIONS_REQUEST,
  FETCH_REACTIONS_SUCCESS,
  FETCH_REACTIONS_FAIL,
  SOCKET_ADD_REACTION,
  SOCKET_REMOVE_REACTION
} from '../Constants/ReactionConstants';

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

// Update all axios calls to use BASE_URL
axios.defaults.withCredentials = true;

// Add or update reaction
export const addReaction = (messageId, emoji) => async (dispatch) => {
  try {
    dispatch({ type: ADD_REACTION_REQUEST });

    const { data } = await axios.post(`${BASE_URL}/api/react/${messageId}`, { emoji });

    if (data.data) {
      dispatch({
        type: ADD_REACTION_SUCCESS,
        payload: {
          messageId,
          reaction: data.data
        }
      });
    } else {
      dispatch({
        type: REMOVE_REACTION_SUCCESS,
        payload: { messageId, emoji }
      });
    }
  } catch (error) {
    dispatch({
      type: ADD_REACTION_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to add reaction." 
    });
  }
};

// Fetch reactions for a message
export const fetchReactions = (messageId) => async (dispatch) => {
  try {
    dispatch({ type: FETCH_REACTIONS_REQUEST, payload: messageId });


   const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    
    const { data } = await axios.get(`${BASE_URL}/api/reactions/${messageId}`, config);

    dispatch({
      type: FETCH_REACTIONS_SUCCESS,
      payload: {
        messageId,
        reactions: data.data
      }
    });
  } catch (error) {
    dispatch({
      type: FETCH_REACTIONS_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to fetch reactions."
    });
  }
};

// Socket.IO reaction added
export const socketAddReaction = (messageId, reaction) => (dispatch) => {
  dispatch({
    type: SOCKET_ADD_REACTION,
    payload: {
      messageId,
      reaction
    }
  });
};

// Socket.IO reaction removed
export const socketRemoveReaction = (messageId, reactionId) => (dispatch) => {
  dispatch({
    type: SOCKET_REMOVE_REACTION,
    payload: {
      messageId,
      reactionId
    }
  });
};