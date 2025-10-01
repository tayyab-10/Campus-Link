import {
  FETCH_NOTIFICATIONS_REQUEST,
  FETCH_NOTIFICATIONS_SUCCESS,
  FETCH_NOTIFICATIONS_FAIL,
  MARK_AS_READ_SUCCESS,
  MARK_AS_READ_FAIL,
} from '../Constants/notificationConstants';

const initialState = {
  loading: false,
  notifications: [],
unreadCount: 0,
  error: null,
};

export const notificationReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_NOTIFICATIONS_REQUEST:
      return { ...state, loading: true };

    case FETCH_NOTIFICATIONS_SUCCESS:
  return {
    ...state,
    loading: false,
    notifications: action.payload,
    unreadCount: action.payload.filter(n => !n.isRead).length,
  };

    case FETCH_NOTIFICATIONS_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case MARK_AS_READ_SUCCESS:
  const updatedNotifications = state.notifications.map((n) =>
    n._id === action.payload._id ? { ...n, isRead: true } : n
  );
  return {
    ...state,
    notifications: updatedNotifications,
    unreadCount: updatedNotifications.filter(n => !n.isRead).length,
  };

    case MARK_AS_READ_FAIL:
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
