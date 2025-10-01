import { GET_TEAM_TASKS_FAIL } from "../Constants/TaskConstant";
import { ADD_MEMBER_TO_TEAM_FAIL, ADD_MEMBER_TO_TEAM_REQUEST, ADD_MEMBER_TO_TEAM_SUCCESS, ALL_TEAM_MEMBER_FAIL, ALL_TEAM_MEMBER_REQUEST, ALL_TEAM_MEMBER_SUCCESS, CLEAR_ERRORS, CREATE_TEAM_FAIL, CREATE_TEAM_REQUEST, CREATE_TEAM_SUCCESS, GET_ALL_TEAMS_FAIL, GET_ALL_TEAMS_REQUEST, GET_ALL_TEAMS_SUCCESS, GET_MEMBER_BY_ID_FAIL, GET_MEMBER_BY_ID_REQUEST, GET_MEMBER_BY_ID_SUCCESS, GET_SINGLE_TEAMS_FAIL, GET_SINGLE_TEAMS_REQUEST, GET_SINGLE_TEAMS_SUCCESS, GET_TEAM_BY_ID_REQUEST, GET_TEAM_BY_ID_SUCCESS, GET_USER_TEAMS_FAIL, GET_USER_TEAMS_REQUEST, GET_USER_TEAMS_SUCCESS, UPDATE_TEAM_FAIL, UPDATE_TEAM_REQUEST, UPDATE_TEAM_SUCCESS } from "../Constants/TeamConstants";

const initialState = {
    error: null,
    loading: false,
    team:{},
    teams:[]
}
const initialmemberState={
    error: null,
    loading: false,
    members:[],
    leadTeamId: null,
}

export const teamReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_TEAM_REQUEST:
            case GET_ALL_TEAMS_REQUEST:
                case GET_USER_TEAMS_REQUEST:
                    case ALL_TEAM_MEMBER_REQUEST:
                        case GET_TEAM_BY_ID_REQUEST:
            
            return {
                ...state,
                loading: true,
            };
        case CREATE_TEAM_SUCCESS:
            case GET_TEAM_BY_ID_SUCCESS:
            return{
                ...state,
                loading:false,
                team: action.payload
            }

            case GET_USER_TEAMS_SUCCESS:
                case ALL_TEAM_MEMBER_SUCCESS:
                    return{
                        ...state,
                        loading:false,
                        teams: action.payload
                    }
            case GET_ALL_TEAMS_SUCCESS:
                 return{
                        ...state,
                        loading:false,
                        totalteams: action.payload
                    }
       

        case CREATE_TEAM_FAIL:
           case GET_ALL_TEAMS_FAIL:
            case GET_USER_TEAMS_FAIL:
                case ALL_TEAM_MEMBER_FAIL:
                    case GET_TEAM_TASKS_FAIL:
         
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
}

export const GetmemberofteamReducer=(state=initialmemberState,action)=>{
    switch (action.type) {
  
            case GET_SINGLE_TEAMS_REQUEST:
                case GET_MEMBER_BY_ID_REQUEST:
            return {
                ...state,
                loading: true,
            };

            case GET_SINGLE_TEAMS_SUCCESS:
            return{
                ...state,
                loading:false,
                  members: action.payload.members || [], // <- safeguard here too
                leadTeamId: action.payload.leadTeamId,
            }
            case GET_MEMBER_BY_ID_SUCCESS:
            return{
                ...state,
                loading:false,
                teamMembers: action.payload || [], // <- safeguard here too
            }

            case GET_SINGLE_TEAMS_FAIL:
                case GET_MEMBER_BY_ID_FAIL:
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
}

export const AddMemberTeamReducer=(state={},action)=>{
    switch (action.type) {
        case ADD_MEMBER_TO_TEAM_REQUEST:
        
            return {
                ...state,
                loading: true,
            };
        case ADD_MEMBER_TO_TEAM_SUCCESS:
            return{
                ...state,
                loading:false,
                teamMember: action.payload
            }
 

        case ADD_MEMBER_TO_TEAM_FAIL:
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
}

export const updateTeamReducer=(state={team:{}},action)=>{
    switch (action.type) {
        case UPDATE_TEAM_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case UPDATE_TEAM_SUCCESS:
            return {
                ...state,
                loading: false,
                team: action.payload,
            };
        case UPDATE_TEAM_FAIL:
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
}
