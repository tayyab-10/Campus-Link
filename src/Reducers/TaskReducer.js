import { CLEAR_ERRORS, CREATE_TEAM_TASK_FAIL, CREATE_TEAM_TASK_REQUEST, CREATE_TEAM_TASK_SUCCESS, CREATE_VP_TASK_FAIL, CREATE_VP_TASK_REQUEST, CREATE_VP_TASK_SUCCESS, GET_ALL_SOCIETY_TASKS_FAIL, GET_ALL_SOCIETY_TASKS_REQUEST, GET_ALL_SOCIETY_TASKS_SUCCESS, GET_COMPLETED_TASKS_FAIL, GET_COMPLETED_TASKS_REQUEST, GET_COMPLETED_TASKS_SUCCESS, GET_TASKS_COMPLETED_MONTHLY_FAIL, GET_TASKS_COMPLETED_MONTHLY_REQUEST, GET_TASKS_COMPLETED_MONTHLY_SUCCESS, GET_TEAM_TASKS_FAIL, GET_TEAM_TASKS_REQUEST, GET_TEAM_TASKS_SUCCESS, GET_USER_TASKS_FAIL, GET_USER_TASKS_REQUEST, GET_USER_TASKS_SUCCESS, TASKS_COMPLETED_PER_MEMBER_FAIL, TASKS_COMPLETED_PER_MEMBER_REQUEST, TASKS_COMPLETED_PER_MEMBER_SUCCESS, TASKS_PENDING_PER_MEMBER_FAIL, TASKS_PENDING_PER_MEMBER_REQUEST, TASKS_PENDING_PER_MEMBER_SUCCESS, UPDATE_USER_TASK_STATUS_FAIL, UPDATE_USER_TASK_STATUS_REQUEST, UPDATE_USER_TASK_STATUS_SUCCESS, UPLOAD_TASK_FILE_FAIL, UPLOAD_TASK_FILE_REQUEST, UPLOAD_TASK_FILE_SUCCESS, USER_TASKS_PER_SOCIETY_FAIL, USER_TASKS_PER_SOCIETY_REQUEST, USER_TASKS_PER_SOCIETY_SUCCESS } from "../Constants/TaskConstant";

const initialState = {
    error: null,
    loading: false,
    teamTask:{},
}
const initialTaskState={
    error: null,
    loading: false,
    userTasks:[],
    teamTasks:[]
}
const initialteamTaskState={
    error: null,
    loading: false,
    teamTasks:[]
}
export const CreateTaskReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_TEAM_TASK_REQUEST:
          case CREATE_VP_TASK_REQUEST:
            case UPDATE_USER_TASK_STATUS_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case CREATE_TEAM_TASK_SUCCESS:
            case UPDATE_USER_TASK_STATUS_SUCCESS:
            return{
                ...state,
                loading:false,
                teamTask: action.payload
            }
         
        case CREATE_VP_TASK_SUCCESS:{
            return{
                ...state,
                loading:false,
                vpTask: action.payload
            }
        }

        case CREATE_TEAM_TASK_FAIL:
            case UPDATE_USER_TASK_STATUS_FAIL:
              case CREATE_VP_TASK_FAIL:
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

export const GetUserTaskReducer=(state=initialTaskState,action)=>{
    switch (action.type) {
            case GET_USER_TASKS_REQUEST:
                case GET_TEAM_TASKS_REQUEST:
            return {
                ...state,
                loading: true,
            };
      
            case GET_USER_TASKS_SUCCESS:
                return{
                    ...state,
                    loading:false,
                    userTasks: action.payload
                }
            
                case GET_TEAM_TASKS_SUCCESS:
                    return{
                        ...state,
                        loading:false,
                        teamTasks: action.payload
                    }
                

            case GET_USER_TASKS_FAIL:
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


  export const GetAllSocietyTasksReducer = (state =[], action) => {
    switch (action.type) {
      case GET_ALL_SOCIETY_TASKS_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case GET_ALL_SOCIETY_TASKS_SUCCESS:
        console.log("Action payload in reducer:", action.payload); // Debugging line
        return {
          ...state,
          loading: false,
          tasks: action.payload,

        };
      case GET_ALL_SOCIETY_TASKS_FAIL:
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

export const GetTeamTaskReducer=(state=initialteamTaskState,action)=>{
    switch (action.type) {
         
        case GET_TEAM_TASKS_REQUEST:
            case GET_COMPLETED_TASKS_REQUEST:
            return {
                ...state,
                loading: true,
            };
      
            
        case GET_TEAM_TASKS_SUCCESS:
                    return{
                        ...state,
                        loading:false,
                        teamTasks: action.payload
                    }
        case GET_COMPLETED_TASKS_SUCCESS:
            return{
                ...state,
                loading:false,
                groupedTasks: action.payload,
            }
                
        case GET_TEAM_TASKS_FAIL:
            case GET_COMPLETED_TASKS_FAIL:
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
export const uploadTaskFileReducer = (state = {}, action) => {
  switch (action.type) {
    case UPLOAD_TASK_FILE_REQUEST:
      return {
        loading: true,
      };
    case UPLOAD_TASK_FILE_SUCCESS:
      return {
        loading: false,
        success: true,
        task: action.payload,
      };
    case UPLOAD_TASK_FILE_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const completedTasksPerMonthReducer = (state = { tasksCompletedPerMonth: [] }, action) => {
  switch (action.type) {
    case GET_TASKS_COMPLETED_MONTHLY_REQUEST:
      return {
        loading: true,
        tasksCompletedPerMonth: [],
      };
    case GET_TASKS_COMPLETED_MONTHLY_SUCCESS:
      return {
        loading: false,
        tasksCompletedPerMonth: action.payload,
      };
    case GET_TASKS_COMPLETED_MONTHLY_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const tasksCompletedPerMemberReducer = (state = { tasksByMember: [],pendingtasks:[] },action) => {
  switch (action.type) {
    case TASKS_COMPLETED_PER_MEMBER_REQUEST:
      case TASKS_PENDING_PER_MEMBER_REQUEST:
        case USER_TASKS_PER_SOCIETY_REQUEST:
      return {
        loading: true,
        tasksByMember: [],
      };
    case TASKS_COMPLETED_PER_MEMBER_SUCCESS:
      return {
        loading: false,
        tasksByMember: action.payload,
      };
    
    case USER_TASKS_PER_SOCIETY_SUCCESS:
      return {
        loading: false,
        tasks: action.payload,
      };

    case TASKS_PENDING_PER_MEMBER_SUCCESS:
      return {
        loading: false,
        pendingtasks: action.payload,
      };
    case TASKS_COMPLETED_PER_MEMBER_FAIL:
      case TASKS_PENDING_PER_MEMBER_FAIL:
        case USER_TASKS_PER_SOCIETY_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
