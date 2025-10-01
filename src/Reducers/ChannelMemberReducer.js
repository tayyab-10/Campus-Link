import {
  JOIN_CHANNEL_REQUEST,
  JOIN_CHANNEL_SUCCESS,
  JOIN_CHANNEL_FAIL,
  GET_CHANNEL_MEMBERS_REQUEST,
  GET_CHANNEL_MEMBERS_SUCCESS,
  GET_CHANNEL_MEMBERS_FAIL,
  LEAVE_CHANNEL_REQUEST,
  LEAVE_CHANNEL_SUCCESS,
  LEAVE_CHANNEL_FAIL,
  CHANNEL_JOIN_REQUEST_REQUEST,
  CHANNEL_JOIN_REQUEST_SUCCESS,
  CHANNEL_JOIN_REQUEST_FAIL,
  GET_CHANNEL_JOIN_REQUESTS_REQUEST,
  GET_CHANNEL_JOIN_REQUESTS_SUCCESS,
  APPROVE_JOIN_REQUEST_REQUEST,
  APPROVE_JOIN_REQUEST_SUCCESS,
  APPROVE_JOIN_REQUEST_FAIL,
  GET_CHANNEL_JOIN_REQUESTS_FAIL,
  REJECT_JOIN_REQUEST_REQUEST,
  REJECT_JOIN_REQUEST_SUCCESS,
  REJECT_JOIN_REQUEST_FAIL,
  GET_USER_STATUS_IN_CHANNEL_REQUEST,
  GET_USER_STATUS_IN_CHANNEL_SUCCESS,
  GET_USER_STATUS_IN_CHANNEL_FAIL,
} from "../Constants/ChannelMemberConstants";

export const channelJoinReducer = (state = {}, action) => {
  switch (action.type) {
    case JOIN_CHANNEL_REQUEST:
      return { loading: true };
    case JOIN_CHANNEL_SUCCESS:
      return { loading: false, channel: action.payload };
    case JOIN_CHANNEL_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const channelMembersReducer = (state = { members: [] }, action) => {
  switch (action.type) {
    case GET_CHANNEL_MEMBERS_REQUEST:
      case GET_USER_STATUS_IN_CHANNEL_REQUEST:
      return { loading: true };
    case GET_CHANNEL_MEMBERS_SUCCESS:
      return { loading: false, members: action.payload };
    case GET_USER_STATUS_IN_CHANNEL_SUCCESS:
      return { loading: false, channelMember: action.payload };
    case GET_CHANNEL_MEMBERS_FAIL:
      case GET_USER_STATUS_IN_CHANNEL_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const channelLeaveReducer = (state = {}, action) => {
  switch (action.type) {
    case LEAVE_CHANNEL_REQUEST:
      return { loading: true };
    case LEAVE_CHANNEL_SUCCESS:
      return { loading: false, message: action.payload };
    case LEAVE_CHANNEL_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const channelJoinRequestReducer = (state = {}, action) => {
  switch (action.type) {
    case CHANNEL_JOIN_REQUEST_REQUEST:
      case GET_CHANNEL_JOIN_REQUESTS_REQUEST:
        case APPROVE_JOIN_REQUEST_REQUEST:
          case REJECT_JOIN_REQUEST_REQUEST:
      return { loading: true };
    case CHANNEL_JOIN_REQUEST_SUCCESS:
      return { loading: false, success: true, message: action.payload };

    case APPROVE_JOIN_REQUEST_SUCCESS:
      return { loading: false, success: true,approvedRequest: action.payload,};
    
    case REJECT_JOIN_REQUEST_SUCCESS:
      return { loading: false, success: true, rejectedRequest: action.payload };
    
    case GET_CHANNEL_JOIN_REQUESTS_SUCCESS:
      return { loading: false, joinRequests: action.payload };
    case CHANNEL_JOIN_REQUEST_FAIL:
      case GET_CHANNEL_JOIN_REQUESTS_FAIL:
        case APPROVE_JOIN_REQUEST_FAIL:
          case REJECT_JOIN_REQUEST_FAIL:
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};
