import { GET_ALL_FORM_FAIL, GET_ALL_FORM_REQUEST, GET_ALL_FORM_SUCCESS } from "../Constants/Formconstants";
import { CLEAR_ERRORS, GET_ALL_SOCIETY_RESPONSES_FAIL, GET_ALL_SOCIETY_RESPONSES_REQUEST, GET_ALL_SOCIETY_RESPONSES_SUCCESS, GET_USER_FORM_RESPONSE_FAIL, GET_USER_FORM_RESPONSE_REQUEST, GET_USER_FORM_RESPONSE_SUCCESS, SAVE_RESPONSE_FAIL, SAVE_RESPONSE_REQUEST, SAVE_RESPONSE_SUCCESS, UPDATE_USER_RESPONSE_STATUS_FAIL, UPDATE_USER_RESPONSE_STATUS_REQUEST, UPDATE_USER_RESPONSE_STATUS_SUCCESS } from "../Constants/ResponseConstants";

const initialState = {
    error: null,
    loading: false,
    form:{},
}

const initialFormState = {
    error: null,
    loading: false,
    forms:[]
}
export const ResponseReducer=(state=initialState,action)=>{
    switch (action.type) {
        case SAVE_RESPONSE_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case SAVE_RESPONSE_SUCCESS:
            return{
                ...state,
                loading:false,
                form: action.payload
            }

        case SAVE_RESPONSE_FAIL:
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

export const GetResponseReducer=(state=initialFormState,action)=>{
    switch (action.type) {
        case GET_ALL_FORM_REQUEST:
            case GET_ALL_SOCIETY_RESPONSES_REQUEST:
                case GET_USER_FORM_RESPONSE_REQUEST:
            return {
                ...state,
                loading: true,
            };
        case GET_ALL_FORM_SUCCESS:
            case GET_ALL_SOCIETY_RESPONSES_SUCCESS:
                case GET_USER_FORM_RESPONSE_SUCCESS:
            return{
                ...state,
                loading:false,
                forms: action.payload
            }

        case GET_ALL_FORM_FAIL:
            case GET_ALL_SOCIETY_RESPONSES_FAIL:
                case GET_USER_FORM_RESPONSE_FAIL:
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


export const GetSingleSocietyResponses=(state=initialFormState,action)=>{
    switch (action.type) {
      
            case GET_ALL_SOCIETY_RESPONSES_REQUEST:
            return {
                ...state,
                loading: true,
            };
      
            case GET_ALL_SOCIETY_RESPONSES_SUCCESS:
            return{
                ...state,
                loading:false,
                forms: action.payload
            }

            case GET_ALL_SOCIETY_RESPONSES_FAIL:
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


export const Update_user_response=(state={},action)=>{
    switch (action.type) {
      
            case UPDATE_USER_RESPONSE_STATUS_REQUEST:
            return {
                ...state,
                loading: true,
            };
      
            case UPDATE_USER_RESPONSE_STATUS_SUCCESS:
            return{
                ...state,
                loading:false,
                form: action.payload
            }

            case UPDATE_USER_RESPONSE_STATUS_FAIL:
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