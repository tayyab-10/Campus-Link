import { CLEAR_ERRORS, CREATE_TEAM_TASK_FAIL, CREATE_TEAM_TASK_REQUEST, CREATE_TEAM_TASK_SUCCESS } from "../Constants/TaskConstant";

const initialState = {
    error: null,
    loading: false,
    teamTask:{},
}
export const CreateTaskReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_TEAM_TASK_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case CREATE_TEAM_TASK_SUCCESS:
            return{
                ...state,
                loading:false,
                newEvent: action.payload
            }
        
 

        case CREATE_TEAM_TASK_FAIL:
            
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
