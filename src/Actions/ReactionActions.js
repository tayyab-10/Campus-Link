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

// Add or update reaction
export const addReaction = (messageId, emoji) => async (dispatch, getState) => {
  try {
    dispatch({ type: ADD_REACTION_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };


    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/react/${messageId}`,
      { emoji },
      config
    );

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
      payload: error.response?.data?.message || error.message
    });
  }
};

// Fetch reactions for a message
export const fetchReactions = (messageId) => async (dispatch, getState) => {
  try {
    dispatch({ type: FETCH_REACTIONS_REQUEST, payload: messageId });


   const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    
    const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/reactions/${messageId}`, config);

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
      payload: error.response?.data?.message || error.message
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