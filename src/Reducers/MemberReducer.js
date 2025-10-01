

import { GET_LEADS_FAIL, GET_LEADS_REQUEST, GET_LEADS_SUCCESS, GET_USER_STATUS_FAIL, GET_USER_STATUS_REQUEST, GET_USER_STATUS_SUCCESS, INVITE_LEAD_FAIL, INVITE_LEAD_REQUEST, INVITE_LEAD_SUCCESS, INVITE_VP_FAIL, INVITE_VP_REQUEST, INVITE_VP_SUCCESS, SEND_INTERVIEW_FAIL, SEND_INTERVIEW_REQUEST, SEND_INTERVIEW_SUCCESS, UPDATE_LEAD_ROLE_FAIL, UPDATE_LEAD_ROLE_REQUEST, UPDATE_LEAD_ROLE_SUCCESS, UPDATE_MEMBER_ROLE_FAIL, UPDATE_MEMBER_ROLE_FAIL_BY_USERID, UPDATE_MEMBER_ROLE_REQUEST, UPDATE_MEMBER_ROLE_REQUEST_BY_USERID, UPDATE_MEMBER_ROLE_SUCCESS, UPDATE_MEMBER_ROLE_SUCCESS_BY_USERID } from "../Constants/MemberConstants";

const initialUserRoleState = {
  loading: false,
  role: null,
  error: null,
};

const initialState = {
    member: {},
    error: null,
    loading:false,
    leads:[]
  };

  export const userStatusInSocietyReducer = (state = initialUserRoleState, action) => {
  switch (action.type) {
    case GET_USER_STATUS_REQUEST:
      return { ...state, loading: true, error: null };
    case GET_USER_STATUS_SUCCESS:
      return { ...state, loading: false, status: action.payload };
    case GET_USER_STATUS_FAIL:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
  
  export const societyMembersReducer = (state = initialState, action) => {
    switch (action.type) {
      case UPDATE_MEMBER_ROLE_REQUEST:
        case UPDATE_MEMBER_ROLE_REQUEST_BY_USERID:
        return {
          ...state,
          loading:true
        };
      case UPDATE_MEMBER_ROLE_SUCCESS:
        case UPDATE_MEMBER_ROLE_SUCCESS_BY_USERID:
        return {
          ...state,
          member: state.member.map((member) =>
            member.id === action.payload.id ? action.payload : member
          ),
        };
      case UPDATE_MEMBER_ROLE_FAIL:
        case UPDATE_MEMBER_ROLE_FAIL_BY_USERID:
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


export const InviteLeadReducer = (state = {}, action) => {
  switch (action.type) {
    case INVITE_LEAD_REQUEST:
      case INVITE_VP_REQUEST:
      return { loading: true };
    case INVITE_LEAD_SUCCESS:
      case INVITE_VP_SUCCESS:
      return { loading: false, message: action.payload };
    case INVITE_LEAD_FAIL:
      case INVITE_VP_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const SendInterviewReducer = (state = {}, action) => {
  switch (action.type) {
    case SEND_INTERVIEW_REQUEST:
      return { loading: true };
    case SEND_INTERVIEW_SUCCESS:
      return { loading: false, message: action.payload };
    case SEND_INTERVIEW_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

  