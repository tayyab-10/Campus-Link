// import {CLEAR_ERRORS,FORGOT_PASSWORD_FAIL,FORGOT_PASSWORD_REQUEST,FORGOT_PASSWORD_SUCCESS,LOAD_USER_FAIL, LOAD_USER_REQUEST, LOAD_USER_SUCCESS, LOGIN_FAIL,LOGIN_REQUEST,LOGIN_SUCCESS, LOGOUT_FAIL, LOGOUT_SUCCESS, REGISTER_USER_FAIL, REGISTER_USER_REQUEST, REGISTER_USER_SUCCESS, RESET_PASSWORD_FAIL, RESET_PASSWORD_REQUEST, RESET_PASSWORD_SUCCESS, UPDATE_PASSWORD_RESET, UPDATE_PROFILE_FAIL, UPDATE_PROFILE_REQUEST, UPDATE_PROFILE_SUCCESS} from "../Constants/UserConstants"

// const initialState = {
//   user: null,
//   loading: false,
//   isAuthenticated: false,
//   error: null,
//   isMFAEnabled: false,
//   userId: null,
//   otpLoading: false,
//   otpError: null,
// };


//   export const userReducer = (state = initialState, action) => {
//     switch (action.type) {
//       case LOGIN_REQUEST:
//       case REGISTER_USER_REQUEST:
//       case LOAD_USER_REQUEST:
//         return {
//           ...state,
//           loading: true,
//           isAuthenticated: false,
//         };
  
//       case LOGIN_SUCCESS:
//       case REGISTER_USER_SUCCESS:
//       case LOAD_USER_SUCCESS:
//         return {
//           ...state,
//           loading: false,
//           isAuthenticated: true,
//           user: action.payload,
//           error: null, // Ensure error is cleared on success
//         };
  
//       case LOGOUT_SUCCESS:
//         return {
//           ...state,
//           loading: false,
//           isAuthenticated: false,
//           user: null,
//         };
  
//       case LOGOUT_FAIL:
//         return {
//           ...state,
//           loading: false,
//           error: action.payload, // Keep user state unchanged
//         };
  
//       case LOGIN_FAIL:
//       case REGISTER_USER_FAIL:
//       case LOAD_USER_FAIL:
//         console.log("Redux Error:", action.payload); // Debugging
//         return {
//           ...state,
//           loading: false,
//           isAuthenticated: false,
//           user: null,
//           error: action.payload, // Ensure error is correctly set
//         };
  
//       case CLEAR_ERRORS:
//         return {
//           ...state,
//           error: null,
//         };
  
//       default:
//         return state;
//     }
//   };

// export const forgotPasswordReducer = (state = {}, action) => {
//     switch (action.type) {
//       case FORGOT_PASSWORD_REQUEST:
//       case RESET_PASSWORD_REQUEST:
//         return {
//           ...state,
//           loading: true,
//           error: null,
//         };
//       case FORGOT_PASSWORD_SUCCESS:
//         return {
//           ...state,
//           loading: false,
//           message: action.payload,
//         };
  
//       case RESET_PASSWORD_SUCCESS:
//         return {
//           ...state,
//           loading: false,
//           success: action.payload,
//         };
  
//       case FORGOT_PASSWORD_FAIL:
//       case RESET_PASSWORD_FAIL:
//         return {
//           ...state,
//           loading: false,
//           error: action.payload,
//         };
  
//       case CLEAR_ERRORS:
//         return {
//           ...state,
//           error: null,
//         };
  
//       default:
//         return state;
//     }
//   };


//   export const UpdateProfileReducer = (state = {}, action) => {
//     switch (action.type) {
//       case UPDATE_PROFILE_REQUEST:
//         return {
//           ...state,
//           loading: true,
//           error: null,
//         };
//       case UPDATE_PROFILE_SUCCESS:
//         return {
//           ...state,
//           loading: false,
//           isUpdated:action.payload
//         };
  
//           case UPDATE_PASSWORD_RESET:
//           return {
//               ...state,
//               isUpdated:false
//           } 
  
//       case UPDATE_PROFILE_FAIL:
//         return {
//           ...state,
//           loading: false,
//           error: action.payload,
//         };
  
//       case CLEAR_ERRORS:
//         return {
//           ...state,
//           error: null,
//         };
  
//       default:
//         return state;
//     }
//   };


import {
  CLEAR_ERRORS,
  FORGOT_PASSWORD_FAIL,
  FORGOT_PASSWORD_REQUEST,
  FORGOT_PASSWORD_SUCCESS,
  LOAD_USER_FAIL,
  LOAD_USER_REQUEST,
  LOAD_USER_SUCCESS,
  LOGIN_FAIL,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT_FAIL,
  LOGOUT_SUCCESS,
  REGISTER_USER_FAIL,
  REGISTER_USER_REQUEST,
  REGISTER_USER_SUCCESS,
  RESET_PASSWORD_FAIL,
  RESET_PASSWORD_REQUEST,
  RESET_PASSWORD_SUCCESS,
  UPDATE_PASSWORD_RESET,
  UPDATE_PROFILE_FAIL,
  UPDATE_PROFILE_REQUEST,
  UPDATE_PROFILE_SUCCESS,
  VERIFY_OTP_REQUEST,
  VERIFY_OTP_SUCCESS,
  VERIFY_OTP_FAIL,
  GOOGLE_SIGNIN_REQUEST,
  GOOGLE_SIGNIN_SUCCESS,
  GOOGLE_SIGNIN_FAIL,
} from "../Constants/UserConstants";

const initialState = {
  user: null,
  loading: false,
  isAuthenticated: false,
  error: null,
  isMFAEnabled: false,
  userId: null,
  otpLoading: false,
  otpError: null,
};

export const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
    case REGISTER_USER_REQUEST:
    case LOAD_USER_REQUEST:
    case GOOGLE_SIGNIN_REQUEST:
      return {
        ...state,
        loading: true,
        isAuthenticated: false,
        error: null,
      };

    case LOGIN_SUCCESS:
    case REGISTER_USER_SUCCESS:
      if (action.payload.isMFAEnabled) {
        return {
          ...state,
          loading: false,
          isAuthenticated: true,
          isMFAEnabled: true,
          userId: action.payload.userId,
          error: null,
        };
      }
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user || action.payload,
        isMFAEnabled: false,
        userId: null,
        error: null,
      };

    case LOAD_USER_SUCCESS:
    case GOOGLE_SIGNIN_SUCCESS:
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload,
        error: null,
      };

    case VERIFY_OTP_REQUEST:
      return {
        ...state,
        otpLoading: true,
        otpError: null,
      };

    case VERIFY_OTP_SUCCESS:
      return {
        ...state,
        otpLoading: false,
        isAuthenticated: true,
        user: action.payload,
        isMFAEnabled: false,
        userId: null,
        otpError: null,
      };

    case VERIFY_OTP_FAIL:
      return {
        ...state,
        otpLoading: false,
        otpError: action.payload,
      };

    case LOGOUT_SUCCESS:
      return {
        ...initialState,
      };

    case LOGOUT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case LOGIN_FAIL:
    case REGISTER_USER_FAIL:
    case LOAD_USER_FAIL:
    case GOOGLE_SIGNIN_FAIL:
      console.log("Redux Error:", action.payload); // Debugging
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload,
      };

    case CLEAR_ERRORS:
      return {
        ...state,
        error: null,
        otpError: null,
      };

    default:
      return state;
  }
};

export const forgotPasswordReducer = (state = {}, action) => {
  switch (action.type) {
    case FORGOT_PASSWORD_REQUEST:
    case RESET_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FORGOT_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload,
      };

    case RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        success: action.payload,
      };

    case FORGOT_PASSWORD_FAIL:
    case RESET_PASSWORD_FAIL:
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

export const UpdateProfileReducer = (state = {}, action) => {
  switch (action.type) {
    case UPDATE_PROFILE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case UPDATE_PROFILE_SUCCESS:
      return {
        ...state,
        loading: false,
        isUpdated: action.payload,
      };

    case UPDATE_PASSWORD_RESET:
      return {
        ...state,
        isUpdated: false,
      };

    case UPDATE_PROFILE_FAIL:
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


  