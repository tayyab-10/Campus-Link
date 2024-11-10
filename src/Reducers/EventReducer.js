import { CLEAR_ERRORS, CREATE_EVENT_FAIL, CREATE_EVENT_REQUEST, CREATE_EVENT_SUCCESS, GET_EVENT_FAIL, GET_EVENT_REQUEST, GET_EVENT_SUCCESS } from "../Constants/EventConstants";

const initialState = {
    error: null,
    loading: false,
    newEvent:{},
}

const userinitialState = {
    error: null,
    loading: false,
    events:[]
}
export const EventReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_EVENT_REQUEST:
            case GET_EVENT_REQUEST:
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

        case CREATE_EVENT_FAIL:
            case GET_EVENT_FAIL:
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

            case GET_EVENT_FAIL:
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
