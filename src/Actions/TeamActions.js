import axios from "axios";
import { CREATE_TEAM_FAIL, CREATE_TEAM_REQUEST, CREATE_TEAM_SUCCESS, GET_ALL_TEAMS_FAIL, GET_ALL_TEAMS_REQUEST, GET_ALL_TEAMS_SUCCESS } from "../Constants/TeamConstants";


const backendUrl = "https://campus-link-hbro.onrender.com";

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
      `${backendUrl}/api/teams/createTeam/${societyId}`,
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
        `${backendUrl}/api/teams/getAllTeams/${societyId}`,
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
  
