import axios from "axios";
import { GET_LEADS_FAIL, GET_LEADS_REQUEST, GET_LEADS_SUCCESS, UPDATE_LEAD_ROLE_FAIL, UPDATE_LEAD_ROLE_REQUEST, UPDATE_LEAD_ROLE_SUCCESS, UPDATE_MEMBER_ROLE_FAIL, UPDATE_MEMBER_ROLE_REQUEST, UPDATE_MEMBER_ROLE_SUCCESS } from "../Constants/MemberConstants";
const backendUrl = "https://campus-link-hbro.onrender.com";


axios.defaults.withCredentials = true;
export const updateMemberRole = (memberId, newRole) => async (dispatch) => {
    try {
        dispatch({type: UPDATE_MEMBER_ROLE_REQUEST})
        const config = {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            credentials: "include",
          };
      const { data } = await axios.put(`${backendUrl}/api/member/updateMember/${memberId}`, {
        role: newRole,
        config
      });
      
  
      dispatch({
        type: UPDATE_MEMBER_ROLE_SUCCESS,
        payload: data.member,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_MEMBER_ROLE_FAIL,
        payload: error.response.data.message || 'Failed to update role',
      });
    }
  };

  export const updateLeadWithTeamId = (memberId, teamId, newRole) => async (dispatch) => {
    try {
      dispatch({ type: UPDATE_LEAD_ROLE_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };
  
      const { data } = await axios.put(
        `${backendUrl}/api/member/updateLead/${memberId}`,
        { teamId, role: newRole }, // Correct request body
        config // Configuration
      );
  
      dispatch({
        type: UPDATE_LEAD_ROLE_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: UPDATE_LEAD_ROLE_FAIL,
        payload: error.response?.data?.message || "Failed to update role",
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
      const { data } = await axios.post(`${backendUrl}/api/member/getLeads/${societyId}`,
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
        payload: error.response.data.message || 'Failed to update role',
      });
    }
  };