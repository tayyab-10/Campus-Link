import { GET_LEADS_FAIL, GET_LEADS_REQUEST, GET_LEADS_SUCCESS, UPDATE_LEAD_ROLE_FAIL, UPDATE_LEAD_ROLE_REQUEST, UPDATE_LEAD_ROLE_SUCCESS, UPDATE_MEMBER_ROLE_FAIL, UPDATE_MEMBER_ROLE_REQUEST, UPDATE_MEMBER_ROLE_SUCCESS } from "../Constants/MemberConstants";

const initialState = {
    member: {},
    error: null,
    loading:false,
    leads:[]
  };
  
  export const societyMembersReducer = (state = initialState, action) => {
    switch (action.type) {
      case UPDATE_MEMBER_ROLE_REQUEST:
        return {
          ...state,
          loading:true
        };
      case UPDATE_MEMBER_ROLE_SUCCESS:
        return {
          ...state,
          member: state.member.map((member) =>
            member.id === action.payload.id ? action.payload : member
          ),
        };
      case UPDATE_MEMBER_ROLE_FAIL:
        return {
          ...state,
          error: action.payload,
        };
      default:
        return state;
    }
  };

  export const updateLeadReducer = (state = initialState, action) => {
    switch (action.type) {
      case UPDATE_LEAD_ROLE_REQUEST:
        return {
          ...state,
          loading:true
        };
      case UPDATE_LEAD_ROLE_SUCCESS:
        return {
          ...state,
          member: state.member.map((member) =>
            member.id === action.payload.id ? action.payload : member
          ),
        };
      case UPDATE_LEAD_ROLE_FAIL:
        return {
          ...state,
          error: action.payload,
        };
      default:
        return state;
    }
  };


  export const GetSocietyleadsReducer = (state = initialState, action) => {
    switch (action.type) {
      case GET_LEADS_REQUEST:
        return {
          ...state,
          loading:true
        };
      case GET_LEADS_SUCCESS:
        return {
          ...state,
        leads:action.payload
        };
      case GET_LEADS_FAIL:
        return {
          ...state,
          error: action.payload,
        };
      default:
        return state;
    }
  };
  