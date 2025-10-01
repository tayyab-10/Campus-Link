import { ADD_SOCIETY_MEMBER_FAIL, ADD_SOCIETY_MEMBER_REQUEST, ADD_SOCIETY_MEMBER_SUCCESS, CLEAR_ERRORS, CLEAR_SOCIETY_MEMBERS, CREATE_SOCIETY_FAIL, CREATE_SOCIETY_REQUEST, CREATE_SOCIETY_SUCCESS, GET_SINGLE_SOCIETY_FAIL, GET_SINGLE_SOCIETY_REQUEST, GET_SINGLE_SOCIETY_SUCCESS, GET_SOCIETY_BY_ID_FAIL, GET_SOCIETY_BY_ID_REQUEST, GET_SOCIETY_BY_ID_SUCCESS, GET_SOCIETY_FAIL, GET_SOCIETY_FAIL_ADMIN, GET_SOCIETY_MEMBER_FAIL, GET_SOCIETY_MEMBER_REQUEST, GET_SOCIETY_MEMBER_SUCCESS, GET_SOCIETY_REQUEST, GET_SOCIETY_REQUEST_ADMIN, GET_SOCIETY_SUCCESS, GET_SOCIETY_SUCCESS_ADMIN, GET_USER_SOCIETY_FAIL, GET_USER_SOCIETY_REQUEST, GET_USER_SOCIETY_SUCCESS, UPDATE_SOCIETY_FAIL, UPDATE_SOCIETY_REQUEST, UPDATE_SOCIETY_SUCCESS } from "../Constants/SocietyConstants";

// Initial states for each reducer
const initialSocietyState = {
  societies: [],
  loading: false,
  error: null,
};

  
  const initialSingleSocietyState = {
    loading: false,
    society: null,
    error: null,
  };
  
  const initialCreateSocietyState = {
    loading: false,
    isAuthenticated: false,
    error: null,
    updatedSociety:{}
  };
  
  const initialMemberState = {
    loading: false,
    isAuthenticated: false,
    error: null,
    members:[],
    newMember:{}
  };
  const initialGetMemberState={
    loading: false,
    isAuthenticated: false,
    error: null,
    members:[],
    filteredMembers:[]

  }
  // Reducer for getting multiple societies
  export const societiesReducer = (state = initialSocietyState, action) => {
    switch (action.type) {
      case GET_SOCIETY_REQUEST:
        case GET_USER_SOCIETY_REQUEST:
          case GET_SOCIETY_REQUEST_ADMIN:
        return {
          ...state,
          loading: true,
        };
      case GET_SOCIETY_SUCCESS:
        case GET_USER_SOCIETY_SUCCESS:
          case GET_SOCIETY_SUCCESS_ADMIN:
        return {
          ...state,
          loading: false,
          societies: action.payload,
        };
      case GET_SOCIETY_FAIL:
        case GET_USER_SOCIETY_FAIL:
          case GET_SOCIETY_FAIL_ADMIN:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      case 'LOGOUT_USER':
        return {
          ...state,
          societies: [],
          loading: false,
          error: null,
        };
      default:
        return state;
    }
  };
  
  // Reducer for getting a single society
  export const singleSocietyReducer = (state = initialSingleSocietyState, action) => {
    switch (action.type) {
      case GET_SINGLE_SOCIETY_REQUEST:
        case GET_SOCIETY_BY_ID_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case GET_SINGLE_SOCIETY_SUCCESS:
        case GET_SOCIETY_BY_ID_SUCCESS:
        return {
          ...state,
          loading: false,
          society: action.payload,
        };
      case GET_SINGLE_SOCIETY_FAIL:
        case GET_SOCIETY_BY_ID_FAIL:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      default:
        return state;
    }
  };
  
  // Reducer for creating a society
  export const createSocietyReducer = (state = initialCreateSocietyState, action) => {
    switch (action.type) {
      case CREATE_SOCIETY_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case CREATE_SOCIETY_SUCCESS:
        return {
          ...state,
          loading: false,
          isAuthenticated: action.payload,
          newSociety:action.payload
        };
      case CREATE_SOCIETY_FAIL:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      default:
        return state;
    }
  };

  export const updateSocietyReducer = (state = initialCreateSocietyState, action) => {
    switch (action.type) {
      case UPDATE_SOCIETY_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case UPDATE_SOCIETY_SUCCESS:
        return {
          ...state,
          loading: false,
          updatedSociety:action.payload
        };
      case UPDATE_SOCIETY_FAIL:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      default:
        return state;
    }
  };
   // Reducer for MEmbers
   export const SocietyMembers = (state = initialGetMemberState, action) => {
    switch (action.type) {
      case GET_SOCIETY_MEMBER_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case GET_SOCIETY_MEMBER_SUCCESS:
         const newFilteredMembers = action.payload.filter(member => 
           member.role.toLowerCase() === "lead"
         );
         
         // Create a Set of existing member IDs for quick lookup
         const existingMemberIds = new Set(state.filteredMembers.map(m => m._id));
         
         // Filter out any new members that already exist
         const uniqueNewMembers = newFilteredMembers.filter(
           member => !existingMemberIds.has(member._id)
         );
         
         return {
           ...state,
           loading: false,
           isAuthenticated: action.payload,
           members: action.payload,
           // Only add truly new members
           filteredMembers: [...state.filteredMembers, ...uniqueNewMembers],
         };
      case GET_SOCIETY_MEMBER_FAIL:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      case CLEAR_SOCIETY_MEMBERS:
  return {
    ...state,
    filteredMembers: [], // Clear the array
    members: [], // Clear all members too if needed
  };
      default:
        return state;
    }
  };
  export const AddMemberToSociety = (state = initialMemberState, action) => {
    switch (action.type) {
      case ADD_SOCIETY_MEMBER_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case ADD_SOCIETY_MEMBER_SUCCESS:
      
        return {
          ...state,
          loading: false,
           newMember:action.payload
        };
      case ADD_SOCIETY_MEMBER_FAIL:
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      case CLEAR_ERRORS:
        return {
          ...state,
          error: null,
        };
      default:
        return state;
    }
  };
  
  
  