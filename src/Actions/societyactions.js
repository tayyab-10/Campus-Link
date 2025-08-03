import axios from "axios";
import {
  ADD_SOCIETY_MEMBER_FAIL,
  ADD_SOCIETY_MEMBER_REQUEST,
  ADD_SOCIETY_MEMBER_SUCCESS,
  CLEAR_ERRORS,
  CREATE_SOCIETY_FAIL,
  CREATE_SOCIETY_REQUEST,
  CREATE_SOCIETY_SUCCESS,
  DELETE_SOCIETY_MEMBER_FAIL,
  DELETE_SOCIETY_MEMBER_REQUEST,
  DELETE_SOCIETY_MEMBER_SUCCESS,
  GET_SINGLE_SOCIETY_FAIL,
  GET_SINGLE_SOCIETY_REQUEST,
  GET_SINGLE_SOCIETY_SUCCESS,
  GET_SOCIETY_BY_ID_FAIL,
  GET_SOCIETY_BY_ID_REQUEST,
  GET_SOCIETY_BY_ID_SUCCESS,
  GET_SOCIETY_FAIL,
  GET_SOCIETY_FAIL_ADMIN,
  GET_SOCIETY_MEMBER_FAIL,
  GET_SOCIETY_MEMBER_REQUEST,
  GET_SOCIETY_MEMBER_SUCCESS,
  GET_SOCIETY_REQUEST,
  GET_SOCIETY_REQUEST_ADMIN,
  GET_SOCIETY_SUCCESS,
  GET_SOCIETY_SUCCESS_ADMIN,
  GET_USER_SOCIETY_FAIL,
  GET_USER_SOCIETY_REQUEST,
  GET_USER_SOCIETY_SUCCESS,
  REGISTER_SOCIETY_REQUEST,
  UPDATE_SOCIETY_FAIL,
  UPDATE_SOCIETY_REQUEST,
  UPDATE_SOCIETY_SUCCESS,
} from "../Constants/SocietyConstants";

// Create Society action

axios.defaults.withCredentials = true;

export const createSociety = (formdata) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/createSociety`,
      formdata,
      config
    );

    dispatch({
      type: CREATE_SOCIETY_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: CREATE_SOCIETY_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};

export const updateSociety = (societyId, formdata) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.patch(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/updateSociety/${societyId}`,
      formdata,
      config
    );

    dispatch({
      type: UPDATE_SOCIETY_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_SOCIETY_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};

export const getSocieties = (universityName) => async (dispatch) => {
  try {
    dispatch({ type: GET_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getAllSocieties`,
      { universityName },
      config
    );

    dispatch({
      type: GET_SOCIETY_SUCCESS,
      payload: data.societies,
    });
  } catch (error) {
    dispatch({
      type: GET_SOCIETY_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const getSocietiesAdmin = () => async (dispatch) => {
  try {
    dispatch({ type: GET_SOCIETY_REQUEST_ADMIN });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getAllSocietiesAdmin`,
      config
    );

    dispatch({
      type: GET_SOCIETY_SUCCESS_ADMIN,
      payload: data.societies,
    });
  } catch (error) {
    dispatch({
      type: GET_SOCIETY_FAIL_ADMIN,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const DeleteMemberFromSociety =
  (societyId, memberId) => async (dispatch) => {
    try {
      dispatch({ type: DELETE_SOCIETY_MEMBER_REQUEST });

      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };

      const { data } = await axios.delete(
        `${process.env.REACT_APP_BACKEND_URL}/api/societies/removeMemberFromSociety/${societyId}/${memberId}`,
        config
      );

      dispatch({
        type: DELETE_SOCIETY_MEMBER_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: DELETE_SOCIETY_MEMBER_FAIL,
        payload:
          error.response && error.response.data
            ? error.response.data.error
            : error.message, // Fallback to error message if response is undefined
      });
    }
  };

export const getsocietyById = (formId) => async (dispatch) => {
  try {
    dispatch({ type: GET_SINGLE_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getSocietyByformId/${formId}`,
      config
    );

    dispatch({
      type: GET_SINGLE_SOCIETY_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SINGLE_SOCIETY_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const getsocietyBySocietyId = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_SOCIETY_BY_ID_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getSocietyById/${societyId}`,
      config
    );

    dispatch({
      type: GET_SOCIETY_BY_ID_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: GET_SOCIETY_BY_ID_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const getUserSocieties = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getUserSocieties/${userId}`,
      config
    );

    dispatch({
      type: GET_USER_SOCIETY_SUCCESS,
      payload: data.societies,
    });
  } catch (error) {
    dispatch({
      type: GET_USER_SOCIETY_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const getSocietyMembers = (societyId, role) => async (dispatch) => {
  try {
    dispatch({ type: GET_SOCIETY_MEMBER_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    const body = role ? { role } : {};

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/societies/getMembersOfSociety/${societyId}`,
      body,
      config
    );

    dispatch({
      type: GET_SOCIETY_MEMBER_SUCCESS,
      payload: data.members,
    });
  } catch (error) {
    dispatch({
      type: GET_SOCIETY_MEMBER_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message, // Fallback to error message if response is undefined
    });
  }
};

export const AddMemberTosociety =
  (societyId, userId, teamId, role) => async (dispatch) => {
    try {
      dispatch({ type: ADD_SOCIETY_MEMBER_REQUEST });

      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };

      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/societies/addMemberToSociety/${societyId}/${userId}/${teamId}`,
        { role },
        config
      );

      dispatch({
        type: ADD_SOCIETY_MEMBER_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: ADD_SOCIETY_MEMBER_FAIL,
        payload:
          error.response && error.response.data
            ? error.response.data.error
            : error.message, // Fallback to error message if response is undefined
      });
    }
  };

//Clearing Errors
export const clearError = () => async (dispatch) => {
  dispatch({
    type: CLEAR_ERRORS,
  });
};
