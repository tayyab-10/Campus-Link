import axios from 'axios';
import {
    FETCH_NOTIFICATIONS_FAIL,
  FETCH_NOTIFICATIONS_REQUEST,
  FETCH_NOTIFICATIONS_SUCCESS,
  MARK_AS_READ_FAIL,
  MARK_AS_READ_SUCCESS} from '../Constants/notificationConstants';

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

// Update all axios calls to use BASE_URL
axios.defaults.withCredentials = true;

export const fetchNotifications = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_NOTIFICATIONS_REQUEST });

    const { data } = await axios.get(`${BASE_URL}/api/notifications`, {
      withCredentials: true,
    });

    dispatch({
      type: FETCH_NOTIFICATIONS_SUCCESS,
      payload: data.notifications,
    });
  } catch (error) {
    dispatch({
      type: FETCH_NOTIFICATIONS_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to fetch notifications.",
    });
  }
};

// Mark a notification as read
export const markNotificationAsRead = (notificationId) => async (dispatch) => {
  try {
    const { data } = await axios.patch(
      `${BASE_URL}/api/notifications/${notificationId}/read`,
      {},
      { withCredentials: true }
    );

    dispatch({
      type: MARK_AS_READ_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: MARK_AS_READ_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to mark notification as read.",
    });
  }
};