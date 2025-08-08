import axios from "axios";
import { ADD_MEMBER_TO_TEAM_FAIL, ADD_MEMBER_TO_TEAM_REQUEST, ADD_MEMBER_TO_TEAM_SUCCESS, ALL_TEAM_MEMBER_FAIL, ALL_TEAM_MEMBER_REQUEST, ALL_TEAM_MEMBER_SUCCESS, CREATE_TEAM_FAIL, CREATE_TEAM_REQUEST, CREATE_TEAM_SUCCESS, GET_ALL_TEAMS_FAIL, GET_ALL_TEAMS_REQUEST, GET_ALL_TEAMS_SUCCESS, GET_MEMBER_BY_ID_FAIL, GET_MEMBER_BY_ID_REQUEST, GET_MEMBER_BY_ID_SUCCESS, GET_SINGLE_TEAMS_FAIL, GET_SINGLE_TEAMS_REQUEST, GET_SINGLE_TEAMS_SUCCESS, GET_TEAM_BY_ID_FAIL, GET_TEAM_BY_ID_REQUEST, GET_TEAM_BY_ID_SUCCESS, GET_USER_TEAMS_FAIL, GET_USER_TEAMS_REQUEST, GET_USER_TEAMS_SUCCESS } from "../Constants/TeamConstants";



// Create Society action

axios.defaults.withCredentials = true;

export const createTeam = (societyId,formData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_TEAM_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/teams/createTeam/${societyId}`,
      formData, 
      config
    );

    dispatch({
      type: CREATE_TEAM_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: CREATE_TEAM_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error // Handle specific error messages from backend
          : error.message, // Fallback to a generic error message
    });
  }
};


export const GetAllSocietyTeams = (societyId) => async (dispatch) => {
    try {
      dispatch({ type: GET_ALL_TEAMS_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/api/teams/getAllTeams/${societyId}`,
        config
      );
  
      dispatch({
        type: GET_ALL_TEAMS_SUCCESS,
        payload: data.teams,
      });
    } catch (error) {
      dispatch({
        type: GET_ALL_TEAMS_FAIL,
        payload: 
          error.response && error.response.data 
            ? error.response.data.error // Handle specific error messages from backend
            : error.message, // Fallback to a generic error message
      });
    }
  };

  export const getTeambyID= (teamId) => async (dispatch) => {
    try {
      dispatch({ type: GET_TEAM_BY_ID_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/api/teams/getTeamById/${teamId}`,
        config
      );
  
      dispatch({
        type: GET_TEAM_BY_ID_SUCCESS,
        payload: data.team,
      });
    } catch (error) {
      dispatch({
        type: GET_TEAM_BY_ID_FAIL,
        payload: 
          error.response && error.response.data 
            ? error.response.data.error // Handle specific error messages from backend
            : error.message, // Fallback to a generic error message
      });
    }
  }

  export const getMembersofTeambyId = (teamId) => async (dispatch) => {
    try {
      dispatch({ type: GET_MEMBER_BY_ID_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/api/teams/getMembersOfTeam/${teamId}`,
        config
      );
  
      dispatch({
        type: GET_MEMBER_BY_ID_SUCCESS,
        payload: data.teamMembers,
      });
    } catch (error) {
      dispatch({
        type: GET_MEMBER_BY_ID_FAIL,
        payload: 
          error.response && error.response.data 
            ? error.response.data.error // Handle specific error messages from backend
            : error.message, // Fallback to a generic error message
      });
    }
  }

  export const AddMembertoTeam = (teamId,userId,role) => async (dispatch) => {
    try {
      dispatch({ type: ADD_MEMBER_TO_TEAM_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/teams/addMemberToTeam/${teamId}/${userId}`,
        {role},
        config
      );
  
      dispatch({
        type: ADD_MEMBER_TO_TEAM_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: ADD_MEMBER_TO_TEAM_FAIL,
        payload: 
          error.response && error.response.data 
            ? error.response.data.error // Handle specific error messages from backend
            : error.message, // Fallback to a generic error message
      });
    }
  };

  export const GetMembersOfTeam = (societyId, role = null) => async (dispatch) => {
  try {
    dispatch({ type: GET_SINGLE_TEAMS_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const requestBody = role ? { societyId, role } : { societyId };

    const { data } = await axios.post(
      `${process.env.REACT_APP_BACKEND_URL}/api/teams/getMembersOfTeam`,
      requestBody,
      config
    );

    dispatch({
      type: GET_SINGLE_TEAMS_SUCCESS,
      payload: {
        members: data.members,
        leadTeamId: data.leadTeam, 
      },
    });
  } catch (error) {
    dispatch({
      type: GET_SINGLE_TEAMS_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.message || error.response.data.error
          : error.message,
    });
  }
};
export const getUserConnectedTeams = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_TEAMS_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/teams/get-User-Connected-teams/${userId}`,
      { withCredentials: true }
    );

    dispatch({
      type: GET_USER_TEAMS_SUCCESS,
      payload: data.data,
    });
  } catch (error) {
    dispatch({
      type: GET_USER_TEAMS_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};
  
export const getTotalTeamMembers = () => async (dispatch) => {
  try {
    dispatch({ type: ALL_TEAM_MEMBER_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/teams/get-team-members`,
      { withCredentials: true }
    );

    dispatch({
      type: ALL_TEAM_MEMBER_SUCCESS,
      payload: data.teams, // array of team stats
    });
  } catch (error) {
    dispatch({
      type: ALL_TEAM_MEMBER_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};
  
