import axios from "axios";
import {
  ADD_SOCIETY_MEMBER_FAIL,
  ADD_SOCIETY_MEMBER_REQUEST,
  ADD_SOCIETY_MEMBER_SUCCESS,
  CLEAR_ERRORS,
  CLEAR_SOCIETY_MEMBERS,
  CREATE_SOCIETY_FAIL,
  CREATE_SOCIETY_REQUEST,
  CREATE_SOCIETY_SUCCESS,
  DELETE_SOCIETY_MEMBER_FAIL,
  DELETE_SOCIETY_MEMBER_REQUEST,
  DELETE_SOCIETY_MEMBER_SUCCESS,
  GET_ALL_SOCIETY_TASKS_FAIL,
  GET_ALL_SOCIETY_TASKS_REQUEST,
  GET_ALL_SOCIETY_TASKS_SUCCESS,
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

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

// Update all axios calls to use BASE_URL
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
      `${BASE_URL}/api/societies/createSociety`,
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
          : error.message || "Failed to create society.",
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
      `${BASE_URL}/api/societies/updateSociety/${societyId}`,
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
          : error.message || "Failed to update society.",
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
      `${BASE_URL}/api/societies/getAllSocieties`,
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
          : error.message || "Failed to get all societies.",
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
      `${BASE_URL}/api/societies/getAllSocietiesAdmin`,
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
          : error.message || "Failed to get all societies."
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
        `${BASE_URL}/api/societies/removeMemberFromSociety/${societyId}/${memberId}`,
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
            : error.message || "Failed to remove member from society."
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
      `${BASE_URL}/api/societies/getSocietyByformId/${formId}`,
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
          : error.message || "Failed to get society by form ID."
    });
  }
};


export const addBulkMembers = (societyId, members) => async (dispatch) => {
  try {
    dispatch({ type: 'ADD_BULK_MEMBERS_REQUEST' });
    const { data } = await axios.post(`${BASE_URL}/api/societies/addMember`, {
      societyId,
      members
    });
    dispatch({
      type: 'ADD_BULK_MEMBERS_SUCCESS',
      payload: data // dispatch full response for error handling
    });
    // Refresh members list
    dispatch(getSocietyMembers(societyId));
    return data; // return full response for component
  } catch (error) {
    dispatch({
      type: 'ADD_BULK_MEMBERS_FAIL',
      payload: error.response?.data?.message || 'Failed to add members'
    });
    throw error;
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
      `${BASE_URL}/api/societies/getSocietyById/${societyId}`,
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
          : error.message || "Failed to get society by ID."
    });
  }
};

export const getUserSocieties = (userId) => async (dispatch) => {
  if (!userId) {
    dispatch({
      type: GET_USER_SOCIETY_SUCCESS,
      payload: [],
    });
    return;
  }

  try {
    dispatch({ type: GET_USER_SOCIETY_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${BASE_URL}/api/societies/getUserSocieties/${userId}`,
      config
    );

    dispatch({
      type: GET_USER_SOCIETY_SUCCESS,
      payload: data.societies || [],
    });
  } catch (error) {
    const status = error.response?.status;
    if (status === 404) {
      dispatch({
        type: GET_USER_SOCIETY_SUCCESS,
        payload: [],
      });
      return;
    }

    dispatch({
      type: GET_USER_SOCIETY_FAIL,
      payload:
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Failed to get user societies.",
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
      `${BASE_URL}/api/societies/getMembersOfSociety/${societyId}`,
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
          : error.message || "Failed to get society members."
    });
  }
};
export const AddMemberTosociety =
  (societyId, userId, teamId, role,status) => async (dispatch) => {
    try {
      dispatch({ type: ADD_SOCIETY_MEMBER_REQUEST });

      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };

      // Build base URL without teamId in path
      let url = `${BASE_URL}/api/societies/addMemberToSociety/${societyId}/${userId}`;
      
      // Add teamId as query parameter only if provided and not empty
      if (teamId && teamId.trim() !== "") {
        url += `?teamId=${encodeURIComponent(teamId)}`;
      }

      const { data } = await axios.post(
        url,
        { role, status },
        config
      );

      dispatch({
        type: ADD_SOCIETY_MEMBER_SUCCESS,
        payload: data,
      });
      
      return data; // Return data for potential chaining
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          "Failed to add member to society.";
      
      dispatch({
        type: ADD_SOCIETY_MEMBER_FAIL,
        payload: errorMessage
      });
      
      throw new Error(errorMessage); // Re-throw for error handling in components
    }
  };


export const clearSocietyMembers = () => ({
  type: CLEAR_SOCIETY_MEMBERS
});
//Clearing Errors
export const clearError = () => async (dispatch) => {
  dispatch({
    type: CLEAR_ERRORS,
  });
};
