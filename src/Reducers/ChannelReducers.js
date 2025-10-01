import { CLEAR_ERRORS, CREATE_CHANNEL_FAIL, CREATE_CHANNEL_REQUEST, CREATE_CHANNEL_SUCCESS, GET_CHANNEL_FAIL, GET_CHANNEL_REQUEST, GET_CHANNEL_SUCCESS, GET_USER_CHANNELS_FAIL, GET_USER_CHANNELS_REQUEST, GET_USER_CHANNELS_SUCCESS } from "../Constants/ChannelConstants";

const initialState = {
    error: null,
    loading: false,
    newChannel:{},
}

const userinitialState = {
    error: null,
    loading: false,
    channels:[]
}
export const ChannelReducer=(state=initialState,action)=>{
    switch (action.type) {
        case CREATE_CHANNEL_REQUEST:
            case GET_CHANNEL_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case CREATE_CHANNEL_SUCCESS:
            return{
                ...state,
                loading:false,
                newChannel: action.payload
            }
        
        case GET_CHANNEL_SUCCESS:
            return{
              ...state,
              loading:false,
              channels:action.payload
            }

        case CREATE_CHANNEL_FAIL:
            case GET_CHANNEL_FAIL:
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


export const GetChannelReducer=(state=userinitialState,action)=>{
    switch (action.type) {
     
            case GET_CHANNEL_REQUEST:
             case GET_USER_CHANNELS_REQUEST:
            return {
                ...state,
                loading: true,
            };
   
        
        case GET_CHANNEL_SUCCESS:
            case GET_USER_CHANNELS_SUCCESS:
            return{
              ...state,
              loading:false,
              channels:action.payload
            }

            case GET_CHANNEL_FAIL:
                case GET_USER_CHANNELS_FAIL:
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
