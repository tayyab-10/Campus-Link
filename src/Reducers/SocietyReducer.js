import { CLEAR_ERRORS, CREATE_SOCIETY_FAIL, CREATE_SOCIETY_REQUEST, CREATE_SOCIETY_SUCCESS, GET_SINGLE_SOCIETY_FAIL, GET_SINGLE_SOCIETY_REQUEST, GET_SINGLE_SOCIETY_SUCCESS, GET_SOCIETY_FAIL, GET_SOCIETY_REQUEST, GET_SOCIETY_SUCCESS } from "../Constants/SocietyConstants";

const initialState = {
    error: null,
    societies: [],
    loading: false,
    isAuthenticated:false
}

export const SocietyReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_SOCIETY_REQUEST:
            case CREATE_SOCIETY_REQUEST:
                case GET_SINGLE_SOCIETY_REQUEST:
            return {
                ...state,
                loading: true,
            };
        
        case GET_SOCIETY_SUCCESS:
            return {
                ...state,
                loading: false,
                societies: action.payload
            };
        
        case GET_SINGLE_SOCIETY_SUCCESS:
            return{
                ...state,
                loading:false,
                society:action.payload
            }
            
        case CREATE_SOCIETY_SUCCESS:
            return{
                ...state,
                loading:false,
                isAuthenticated:action.payload
            }
        case GET_SOCIETY_FAIL:
            case CREATE_SOCIETY_FAIL:
                case GET_SINGLE_SOCIETY_FAIL:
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
