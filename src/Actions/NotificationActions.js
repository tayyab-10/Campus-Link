import axios from 'axios';
import {
    FETCH_NOTIFICATIONS_FAIL,
  FETCH_NOTIFICATIONS_REQUEST,
  FETCH_NOTIFICATIONS_SUCCESS,
  MARK_AS_READ_FAIL,
  MARK_AS_READ_SUCCESS} from '../Constants/notificationConstants';

axios.defaults.withCredentials = true;

export const fetchNotifications = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_NOTIFICATIONS_REQUEST });

    const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/notifications`, {
      withCredentials: true,
    });

    dispatch({
      type: FETCH_NOTIFICATIONS_SUCCESS,
      payload: data.notifications,
    });
  } catch (error) {
    dispatch({
      type: FETCH_NOTIFICATIONS_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Mark a notification as read
export const markNotificationAsRead = (notificationId) => async (dispatch) => {
  try {
    const { data } = await axios.patch(
      `${process.env.REACT_APP_BACKEND_URL}/api/notifications/${notificationId}/read`,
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
      payload: error.response?.data?.message || error.message,
    });
  }
};