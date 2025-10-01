import {
  // ...existing imports
  GET_SINGLE_POST_REQUEST,
  GET_SINGLE_POST_SUCCESS,
  GET_SINGLE_POST_FAIL
} from "../Constants/PostConstants";

import axios from "axios";
import { io } from "socket.io-client";
import {
  CREATE_POST_REQUEST,
  CREATE_POST_SUCCESS,
  CREATE_POST_FAIL,
  GET_POSTS_REQUEST,
  GET_POSTS_SUCCESS,
  GET_POSTS_FAIL,
  TOGGLE_LIKE_REQUEST,
  TOGGLE_LIKE_SUCCESS,
  TOGGLE_LIKE_FAIL,
  DELETE_POST_REQUEST,
  DELETE_POST_SUCCESS,
  DELETE_POST_FAIL,
  ADD_COMMENT_REQUEST,
  ADD_COMMENT_SUCCESS,
  ADD_COMMENT_FAIL,
  DELETE_COMMENT_REQUEST,
  DELETE_COMMENT_SUCCESS,
  DELETE_COMMENT_FAIL,
  SHARE_POST_REQUEST,
  SHARE_POST_SUCCESS,
  SHARE_POST_FAIL
} from "../Constants/PostConstants";

let socket;
if (!socket) {
  socket = io(
    process.env.REACT_APP_DEVELOPMENT === "development"
      ? process.env.REACT_APP_LOCAL_DEV_URL
      : process.env.REACT_APP_PROD_DEV_URL,
    { withCredentials: true }
  );
}
const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

export const createPost = (formData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_POST_REQUEST });
    const config = { headers: { "Content-Type": "multipart/form-data" } };
    const { data } = await axios.post(`${BASE_URL}/api/posts`, formData, config);
    dispatch({ type: CREATE_POST_SUCCESS, payload: data.post });
  } catch (error) {
    dispatch({ type: CREATE_POST_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to create post." });
  }
};

export const getSocietyPosts = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_POSTS_REQUEST });
    const { data } = await axios.get(`${BASE_URL}/api/posts/society/${societyId}`);
    dispatch({ type: GET_POSTS_SUCCESS, payload: data.posts });
  } catch (error) {
    dispatch({ type: GET_POSTS_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to get posts." });
  }
};

export const toggleLike = (postId) => async (dispatch) => {
  try {
    dispatch({ type: TOGGLE_LIKE_REQUEST });
    const { data } = await axios.patch(`${BASE_URL}/api/posts/${postId}/like`);
    dispatch({ type: TOGGLE_LIKE_SUCCESS, payload: { postId, likes: data.likes } });
    // Emit socket event for real-time update
    socket.emit("postLike", { postId, likes: data.likes });
  } catch (error) {
    dispatch({ type: TOGGLE_LIKE_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to toggle like." });
  }
};

export const deletePost = (postId) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_POST_REQUEST });
    await axios.delete(`${BASE_URL}/api/posts/${postId}`);
    dispatch({ type: DELETE_POST_SUCCESS, payload: postId });
  } catch (error) {
    dispatch({ type: DELETE_POST_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to delete post." });
  }
};

export const addComment = (postId, text) => async (dispatch) => {
  try {
    dispatch({ type: ADD_COMMENT_REQUEST });
    const { data } = await axios.post(`${BASE_URL}/api/posts/${postId}/comment`, { text });
    dispatch({ type: ADD_COMMENT_SUCCESS, payload: { postId, comments: data.comments } });
    // Emit socket event for real-time update
    socket.emit("postComment", { postId, comments: data.comments });
  } catch (error) {
    dispatch({ type: ADD_COMMENT_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to add comment." });
  }
};

// Listen for real-time post updates
export function listenForPostUpdates(dispatch) {
  if (!socket) return;
  socket.on("postLikeUpdate", ({ postId, likes }) => {
    dispatch({ type: TOGGLE_LIKE_SUCCESS, payload: { postId, likes } });
  });
  socket.on("postCommentUpdate", ({ postId, comments }) => {
    dispatch({ type: ADD_COMMENT_SUCCESS, payload: { postId, comments } });
  });
}

export const deleteComment = (postId, commentId) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_COMMENT_REQUEST });
    await axios.delete(`${BASE_URL}/api/posts/${postId}/comment/${commentId}`);
    dispatch({ type: DELETE_COMMENT_SUCCESS, payload: { postId, commentId } });
  } catch (error) {
    dispatch({ type: DELETE_COMMENT_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to delete comment." });
  }
};

export const sharePost = (postId) => async (dispatch) => {
  try {
    dispatch({ type: SHARE_POST_REQUEST });
    const { data } = await axios.post(`${BASE_URL}/api/posts/${postId}/share`);
    dispatch({ type: SHARE_POST_SUCCESS, payload: { postId, shares: data.shares } });
  } catch (error) {
    dispatch({ type: SHARE_POST_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to share post." });
  }
};

export const getSinglePost = (postId) => async (dispatch) => {
  try {
    dispatch({ type: GET_SINGLE_POST_REQUEST });
    const { data } = await axios.get(`${BASE_URL}/api/posts/${postId}`);
    dispatch({ type: GET_SINGLE_POST_SUCCESS, payload: data.post });
  } catch (error) {
    dispatch({ type: GET_SINGLE_POST_FAIL, payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to get post." });
  }
};
