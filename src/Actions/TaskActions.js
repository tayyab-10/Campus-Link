import axios from "axios";
import { CREATE_TEAM_TASK_FAIL, CREATE_TEAM_TASK_REQUEST, CREATE_TEAM_TASK_SUCCESS, GET_COMPLETED_TASKS_FAIL, GET_COMPLETED_TASKS_REQUEST, GET_COMPLETED_TASKS_SUCCESS, GET_TASKS_COMPLETED_MONTHLY_FAIL, GET_TASKS_COMPLETED_MONTHLY_REQUEST, GET_TASKS_COMPLETED_MONTHLY_SUCCESS, GET_TEAM_TASKS_FAIL, GET_TEAM_TASKS_REQUEST, GET_TEAM_TASKS_SUCCESS, GET_USER_TASKS_FAIL, GET_USER_TASKS_REQUEST, GET_USER_TASKS_SUCCESS, TASKS_COMPLETED_PER_MEMBER_FAIL, TASKS_COMPLETED_PER_MEMBER_REQUEST, TASKS_COMPLETED_PER_MEMBER_SUCCESS, TASKS_PENDING_PER_MEMBER_FAIL, TASKS_PENDING_PER_MEMBER_REQUEST, TASKS_PENDING_PER_MEMBER_SUCCESS, UPDATE_USER_TASK_STATUS_FAIL, UPDATE_USER_TASK_STATUS_REQUEST, UPDATE_USER_TASK_STATUS_SUCCESS, UPLOAD_TASK_FILE_FAIL, UPLOAD_TASK_FILE_REQUEST, UPLOAD_TASK_FILE_SUCCESS, USER_TASKS_PER_SOCIETY_FAIL, USER_TASKS_PER_SOCIETY_REQUEST, USER_TASKS_PER_SOCIETY_SUCCESS } from "../Constants/TaskConstant";
import { UPDATE_USER_RESPONSE_STATUS_SUCCESS } from "../Constants/ResponseConstants";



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
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/createTask/${teamId}/${userId}`,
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


export const GetUserTasks = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_TASKS_REQUEST });
  
    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/getUserTasks/${userId}`,
      config
    );

    dispatch({
      type: GET_USER_TASKS_SUCCESS,
      payload: data.userTasks,
    });
  } catch (error) {
    dispatch({
      type: GET_USER_TASKS_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error // Handle specific error messages from backend
          : error.message, // Fallback to a generic error message
    });
  }
};



export const GetTeamTasks = (teamId) => async (dispatch) => {
  try {
    dispatch({ type: GET_TEAM_TASKS_REQUEST });
  
    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/getTasks/${teamId}`,
      config
    );

    dispatch({
      type: GET_TEAM_TASKS_SUCCESS,
      payload: data.teamTasks,
    });
  } catch (error) {
    dispatch({
      type: GET_TEAM_TASKS_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error // Handle specific error messages from backend
          : error.message, // Fallback to a generic error message
    });
  }
};

export const updateTaskStatus = (taskId,newStatus) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_USER_TASK_STATUS_REQUEST });
  
    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.put(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/updateTask/${taskId}`,{ status: newStatus },
      config
    );

    dispatch({
      type: UPDATE_USER_TASK_STATUS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_USER_TASK_STATUS_FAIL,
      payload: 
        error.response && error.response.data 
          ? error.response.data.error 
          : error.message, 
    });
  }
};

export const uploadTaskFile = (taskId, formData) => async (dispatch) => {
  try {
    dispatch({ type: UPLOAD_TASK_FILE_REQUEST });

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true,
    };

    const { data } = await axios.put(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/uploadAttachments/${taskId}`,
      formData,
      config
    );

    dispatch({
      type: UPLOAD_TASK_FILE_SUCCESS,
      payload: data.task,
    });
  } catch (error) {
    dispatch({
      type: UPLOAD_TASK_FILE_FAIL,
      payload: error?.response?.data?.message || "Upload failed",
    });
  }
};

export const getCompletedTasksByTeam = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_COMPLETED_TASKS_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/get-tasks/completed/${societyId}`,
      { withCredentials: true }
    );

    dispatch({
      type: GET_COMPLETED_TASKS_SUCCESS,
      payload: data.data,
    });
  } catch (error) {
    dispatch({
      type: GET_COMPLETED_TASKS_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const getCompletedTasksPerMonth = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_TASKS_COMPLETED_MONTHLY_REQUEST });

    const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/tasks/get-Month-tasks/completed/${societyId}`);

    dispatch({
      type: GET_TASKS_COMPLETED_MONTHLY_SUCCESS,
      payload: data.tasksCompletedPerMonth,
    });
  } catch (error) {
    dispatch({
      type: GET_TASKS_COMPLETED_MONTHLY_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};

// Get tasks completed per member
export const getTasksCompletedPerMember = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: TASKS_COMPLETED_PER_MEMBER_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/get-tasks-per-Member/completed/${societyId}`
    );

    dispatch({
      type: TASKS_COMPLETED_PER_MEMBER_SUCCESS,
      payload: data.tasksCompletedPerMember,
    });
  } catch (error) {
    dispatch({
      type: TASKS_COMPLETED_PER_MEMBER_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const getTasksPendingPerMember = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: TASKS_PENDING_PER_MEMBER_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/tasks/get-tasks-per-Member/pending/${societyId}`
    );

    dispatch({
      type: TASKS_PENDING_PER_MEMBER_SUCCESS,
      payload: data.pendingTasksPerMember,
    });
  } catch (error) {
    dispatch({
      type: TASKS_PENDING_PER_MEMBER_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const getUserTasksPerSociety = () => async (dispatch) => {
  try {
    dispatch({ type: USER_TASKS_PER_SOCIETY_REQUEST });

    const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/tasks/get-usertasks-per-Society`);

    dispatch({
      type: USER_TASKS_PER_SOCIETY_SUCCESS,
      payload: data.societies, // expecting array of { societyId, societyName, completedTasks }
    });
  } catch (error) {
    dispatch({
      type: USER_TASKS_PER_SOCIETY_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};