import { GET_USER_STATUS_REQUEST, GET_USER_STATUS_SUCCESS, GET_USER_STATUS_FAIL, UPDATE_MEMBER_ROLE_REQUEST_BY_USERID, UPDATE_MEMBER_ROLE_SUCCESS_BY_USERID, UPDATE_MEMBER_ROLE_FAIL_BY_USERID, INDUCTION_REJECTION_REQUEST, INDUCTION_REJECTION_SUCCESS, INDUCTION_REJECTION_FAIL, CANDIDATE_ACCEPT_REQUEST, CANDIDATE_ACCEPT_SUCCESS, CANDIDATE_ACCEPT_FAIL, INTERVIEW_REJECTION_REQUEST, INTERVIEW_REJECTION_SUCCESS, INTERVIEW_REJECTION_FAIL, INVITE_VP_REQUEST, INVITE_VP_SUCCESS, INVITE_VP_FAIL } from "../Constants/MemberConstants";

import axios from "axios";
import { GET_LEADS_FAIL, GET_LEADS_REQUEST, GET_LEADS_SUCCESS, INVITE_LEAD_FAIL, INVITE_LEAD_REQUEST, INVITE_LEAD_SUCCESS, SEND_INTERVIEW_FAIL, SEND_INTERVIEW_REQUEST, SEND_INTERVIEW_SUCCESS, UPDATE_LEAD_ROLE_FAIL, UPDATE_LEAD_ROLE_REQUEST, UPDATE_LEAD_ROLE_SUCCESS, UPDATE_MEMBER_ROLE_FAIL, UPDATE_MEMBER_ROLE_REQUEST, UPDATE_MEMBER_ROLE_SUCCESS } from "../Constants/MemberConstants";

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

// Update all axios calls to use BASE_URL
axios.defaults.withCredentials = true;

export const updateMemberRole = (memberId, newRole,teamId,status) => async (dispatch) => {
    try {
        dispatch({type: UPDATE_MEMBER_ROLE_REQUEST})
        const config = {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            credentials: "include",
          };
      const { data } = await axios.put(`${BASE_URL}/api/member/updateMember/${memberId}`, 
        {role: newRole,status,teamId},
        config
      );
      
  
      dispatch({
        type: UPDATE_MEMBER_ROLE_SUCCESS,
        payload: data.member,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_MEMBER_ROLE_FAIL,
        payload: error.response.data.message || error.message || error.response.data.error || 'Failed to update role',
      });
    }
  };


  export const updateMemberRolebyuserId = (societyId, userId, newRole,status) => async (dispatch) => {
    try {
        dispatch({type: UPDATE_MEMBER_ROLE_REQUEST_BY_USERID})
        const config = {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            credentials: "include",
          };
      const { data } = await axios.put(`${BASE_URL}/api/member/updateMember/${societyId}/${userId}`, 
        {role: newRole,status},
        config
      );
      
  
      dispatch({
        type: UPDATE_MEMBER_ROLE_SUCCESS_BY_USERID,
        payload: data.member,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_MEMBER_ROLE_FAIL_BY_USERID,
        payload: error.response.data.message || error.message || error.response.data.error || 'Failed to update role',
      });
    }
  };
  export const updateLeadWithTeamId = (memberId, teamId) => async (dispatch) => {
    try {
      dispatch({ type: UPDATE_LEAD_ROLE_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.put(
        `${BASE_URL}/api/member/updateLead/${memberId}`,
        { teamId }, // Correct request body
        config // Configuration
      );
  
      dispatch({
        type: UPDATE_LEAD_ROLE_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_LEAD_ROLE_FAIL,
        payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to update role",
      });
    }
  };
  


  export const GetLeadsofSociety = (societyId,role) => async (dispatch) => {
    try {
        dispatch({type: GET_LEADS_REQUEST})

        const config = {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            credentials: "include",
          };
      const { data } = await axios.post(`${BASE_URL}/api/member/getLeads/${societyId}`,
        { role },
        config
      );
      
  
      dispatch({
        type: GET_LEADS_SUCCESS,
        payload: data.leads,
      });
    } catch (error) {
      dispatch({
        type: GET_LEADS_FAIL,
        payload: error.response.data.message || error.message || error.response.data.error || 'Failed to update role',
      });
    }
  };

  // Get a user's status in a society
export const getUserStatusInSociety = (societyId, userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_STATUS_REQUEST });
    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    const { data } = await axios.post(
      `${BASE_URL}/api/member/get-user-status`,
      { societyId, userId },
      config
    );
    dispatch({
      type: GET_USER_STATUS_SUCCESS,
      payload: data.status,
    });
  } catch (error) {
    dispatch({
      type: GET_USER_STATUS_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || 'Failed to get user status',
    });
  }
};

// Invite a Lead
export const inviteLeadToSociety = (societyId, userId, teamId) => async (dispatch) => {
  try {
    dispatch({ type: INVITE_LEAD_REQUEST });

    const { data } = await axios.post(
      `${BASE_URL}/api/member/invite-lead/${societyId}/${userId}`,
      { teamId },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    dispatch({
      type: INVITE_LEAD_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: INVITE_LEAD_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to invite lead.",
    });
  }
};

export const inviteVPToSociety = (societyId, userId, teamId) => async (dispatch) => {
  try {
    dispatch({ type: INVITE_VP_REQUEST });

    const { data } = await axios.post(`${BASE_URL}/api/member/invite-vicePresident/${societyId}/${userId}`,
      { teamId },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    dispatch({
      type: INVITE_VP_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: INVITE_VP_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to invite vice president.",
    });
  }
};

// Send Interview Invite to a Member
export const sendInterviewInvite = (societyId, userId, interviewDetails) => async (dispatch) => {
  try {
    dispatch({ type: SEND_INTERVIEW_REQUEST });

    const { data } = await axios.post(`${BASE_URL}/api/member/send-interview-request/${societyId}/${userId}`
      , { interviewDetails },
    );

    dispatch({
      type: SEND_INTERVIEW_SUCCESS,
      payload: data, // dispatch full response object
    });
    return data; // return full response object for component
  } catch (error) {
    dispatch({
      type: SEND_INTERVIEW_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to send interview invite.",
    });
    throw error;
  }
};

export const inductionRejection= (societyId, userId) => async (dispatch) => {
  try {
    dispatch({ type: INDUCTION_REJECTION_REQUEST });

    await axios.post(`${BASE_URL}/api/member/inductionRejection/${societyId}/${userId}`);

    dispatch({
      type: INDUCTION_REJECTION_SUCCESS,
      payload: "Induction request rejected successfully.",
    });
  } catch (error) {
    dispatch({
      type: INDUCTION_REJECTION_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to reject induction request.",
    });
  }
};

export const candidateAccept= (societyId, userId) => async (dispatch) => {
  try {
    dispatch({ type: CANDIDATE_ACCEPT_REQUEST });
    await axios.post(`${BASE_URL}/api/member/selected/${societyId}/${userId}`);

    dispatch({
      type: CANDIDATE_ACCEPT_SUCCESS,
      payload: "Candidate accepted successfully.",
    });
  } catch (error) {
    dispatch({
      type: CANDIDATE_ACCEPT_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to accept candidate.",
    });
  }
};

export const InterviewRejection= (societyId, userId) => async (dispatch) => {
  try {
    dispatch({ type: INTERVIEW_REJECTION_REQUEST });
    await axios.post(`${BASE_URL}/api/member/interviewRejection/${societyId}/${userId}`);

    dispatch({
      type: INTERVIEW_REJECTION_SUCCESS,
      payload: "Interview request rejected successfully.",
    });
  }
  catch (error) {
    dispatch({
      type: INTERVIEW_REJECTION_FAIL,
      payload: error.response?.data?.message || error.message || error.response?.data?.error || "Failed to reject interview request.",
    });
  }
};
