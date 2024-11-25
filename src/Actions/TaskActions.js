import axios from "axios";
import { CREATE_TEAM_TASK_FAIL, CREATE_TEAM_TASK_REQUEST, CREATE_TEAM_TASK_SUCCESS } from "../Constants/TaskConstant";


const backendUrl = "https://campus-link-hbro.onrender.com";

// Create Society action

axios.defaults.withCredentials = true;

export const createTask = (teamId,userId,formData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_TEAM_TASK_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${backendUrl}/api/tasks/createTask/${teamId}/${userId}`,
      formData, 
      config
    );

    dispatch({
      type: CREATE_TEAM_TASK_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: CREATE_TEAM_TASK_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error // Handle specific error messages from backend
          : error.message, // Fallback to a generic error message
    });
  }
};
