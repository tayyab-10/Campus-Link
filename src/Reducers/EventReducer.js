import { CLEAR_ERRORS, CREATE_EVENT_FAIL, CREATE_EVENT_REQUEST, CREATE_EVENT_SUCCESS, DELETE_EVENT_REQUEST, EVENTS_ATTENDED_FAIL, EVENTS_ATTENDED_REQUEST, EVENTS_ATTENDED_SUCCESS, EVENTS_PER_YEAR_FAIL, EVENTS_PER_YEAR_REQUEST, EVENTS_PER_YEAR_SUCCESS, FEEDBACK_EVENT_FAIL, FEEDBACK_EVENT_REQUEST, FEEDBACK_EVENT_SUCCESS, GET_ALL_SOCIETY_EVENT_FAIL, GET_ALL_SOCIETY_EVENT_REQUEST, GET_ALL_SOCIETY_EVENT_SUCCESS, GET_EVENT_BY_ID_FAIL, GET_EVENT_BY_ID_REQUEST, GET_EVENT_BY_ID_SUCCESS, GET_EVENT_FAIL, GET_EVENT_REQUEST, GET_EVENT_SUCCESS, REGISTER_EVENT_FAIL, REGISTER_EVENT_REQUEST, REGISTER_EVENT_SUCCESS, UPDATE_EVENT_FAIL, UPDATE_EVENT_REQUEST, UPDATE_EVENT_SUCCESS } from "../Constants/EventConstants";

const initialState = {
    error: null,
    loading: false,
    newEvent:{},
    updatedEvent:{}
}

const userinitialState = {
    error: null,
    loading: false,
    events:[],
    event:{}
}
export const EventReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_EVENT_REQUEST:
            case GET_EVENT_REQUEST:
                case EVENTS_PER_YEAR_REQUEST:
                    case GET_EVENT_BY_ID_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case CREATE_EVENT_SUCCESS:
            return{
                ...state,
                loading:false,
                newEvent: action.payload
            }
            
        case GET_EVENT_SUCCESS:
            return{
              ...state,
              loading:false,
              events:action.payload
            }
        case EVENTS_PER_YEAR_SUCCESS:
            return{
              ...state,
              loading:false,
              eventsbyyear:action.payload
            }
        case GET_EVENT_BY_ID_SUCCESS:
            return{
              ...state,
              loading:false,
              event:action.payload
            }
        case CREATE_EVENT_FAIL:
            case GET_EVENT_FAIL:
                 case EVENTS_PER_YEAR_FAIL:
                    case GET_EVENT_BY_ID_FAIL:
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

export const UpdateEventReducer=(state=initialState,action)=>{
    switch (action.type) {
        case UPDATE_EVENT_REQUEST:
             
            return {
                ...state,
                loading: true,
            };
        case UPDATE_EVENT_SUCCESS:
            return{
                ...state,
                loading:false,
                updatedEvent: action.payload
            }
        
     

        case UPDATE_EVENT_FAIL:
           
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


export const GetUserEventReducer=(state=userinitialState,action)=>{
    switch (action.type) {
     
            case GET_EVENT_REQUEST:
                case GET_ALL_SOCIETY_EVENT_REQUEST:
                    case REGISTER_EVENT_REQUEST:
            return {
                ...state,
                loading: true,
            };
   
        
        case GET_EVENT_SUCCESS:
            case GET_ALL_SOCIETY_EVENT_SUCCESS:
            return{
              ...state,
              loading:false,
              events:action.payload
            }

            case REGISTER_EVENT_SUCCESS:
    
            return{
              ...state,
              loading:false,
              event:action.payload
            }

            case GET_EVENT_FAIL:
                case GET_ALL_SOCIETY_EVENT_FAIL:
                    case REGISTER_EVENT_FAIL:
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



export const GetUserRegisterEvents=(state=userinitialState,action)=>{
    switch (action.type) {
     
            case GET_EVENT_REQUEST:
                case EVENTS_ATTENDED_REQUEST:
                
            return {
                ...state,
                loading: true,
            };
   
        
        case GET_EVENT_SUCCESS:
            
            return{
                ...state,
                loading:false,
                events:action.payload
            }
            
        case EVENTS_ATTENDED_SUCCESS:
             return{
                ...state,
                loading:false,
                societies:action.payload
            }

            case GET_EVENT_FAIL:
              case EVENTS_ATTENDED_FAIL:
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


export const UserEventFeedback=(state=userinitialState,action)=>{
    switch (action.type) {
     
            case FEEDBACK_EVENT_REQUEST:
                
            return {
                ...state,
                loading: true,
            };
   
        
        case FEEDBACK_EVENT_SUCCESS:
          
            return{
              ...state,
              loading:false,
              event:action.payload
            }

            

            case FEEDBACK_EVENT_FAIL:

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
