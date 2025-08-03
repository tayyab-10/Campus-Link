import {
  REGISTER_SOCIETY_REQUEST,
  REGISTER_SOCIETY_REQUEST_SUCCESS,
  REGISTER_SOCIETY_REQUEST_FAIL,
  GET_ALL_SOCIETY_REQUESTS,
  GET_ALL_SOCIETY_REQUESTS_SUCCESS,
  GET_ALL_SOCIETY_REQUESTS_FAIL,
  APPROVE_SOCIETY_REQUEST,
  APPROVE_SOCIETY_REQUEST_SUCCESS,
  APPROVE_SOCIETY_REQUEST_FAIL,
  REJECT_SOCIETY_REQUEST,
  REJECT_SOCIETY_REQUEST_SUCCESS,
  REJECT_SOCIETY_REQUEST_FAIL,
  DELETE_SOCIETY_REQUEST,
  DELETE_SOCIETY_REQUEST_SUCCESS,
  DELETE_SOCIETY_REQUEST_FAIL,
  CLEAR_SOCIETY_ERRORS,
} from "../Constants/SocietyConstants";

const initialState = {
  loading: false,
  requests: [],
  error: null,
  message: null,
};

export const societyReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER_SOCIETY_REQUEST:
    case GET_ALL_SOCIETY_REQUESTS:
    case APPROVE_SOCIETY_REQUEST:
    case REJECT_SOCIETY_REQUEST:
    case DELETE_SOCIETY_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case REGISTER_SOCIETY_REQUEST_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload.message,
      };

    case GET_ALL_SOCIETY_REQUESTS_SUCCESS:
      return {
        ...state,
        loading: false,
        requests: action.payload,
      };

    case APPROVE_SOCIETY_REQUEST_SUCCESS:
    case REJECT_SOCIETY_REQUEST_SUCCESS:
    case DELETE_SOCIETY_REQUEST_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
      };

    case REGISTER_SOCIETY_REQUEST_FAIL:
    case GET_ALL_SOCIETY_REQUESTS_FAIL:
    case APPROVE_SOCIETY_REQUEST_FAIL:
    case REJECT_SOCIETY_REQUEST_FAIL:
    case DELETE_SOCIETY_REQUEST_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case CLEAR_SOCIETY_ERRORS:
      return {
        ...state,
        error: null,
        message: null,
      };

    default:
      return state;
  }
};
