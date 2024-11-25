import { CLEAR_ERRORS, CREATE_TEAM_FAIL, CREATE_TEAM_REQUEST, CREATE_TEAM_SUCCESS, GET_ALL_TEAMS_FAIL, GET_ALL_TEAMS_REQUEST, GET_ALL_TEAMS_SUCCESS } from "../Constants/TeamConstants";

const initialState = {
    error: null,
    loading: false,
    team:{},
    teams:[]
}

export const teamReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_TEAM_REQUEST:
            case GET_ALL_TEAMS_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case CREATE_TEAM_SUCCESS:
            return{
                ...state,
                loading:false,
                team: action.payload
            }

        case GET_ALL_TEAMS_SUCCESS:
                return{
                    ...state,
                    loading:false,
                    teams: action.payload
                }
       
   

        case CREATE_TEAM_FAIL:
           case GET_ALL_TEAMS_FAIL:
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
