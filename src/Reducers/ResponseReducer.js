import { CLEAR_ERRORS, SAVE_RESPONSE_FAIL, SAVE_RESPONSE_REQUEST, SAVE_RESPONSE_SUCCESS } from "../Constants/ResponseConstants";

const initialState = {
    error: null,
    loading: false,
    form:{}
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