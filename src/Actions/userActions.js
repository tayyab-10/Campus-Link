import axios from "axios";
import {
  CLEAR_ERRORS,
  CONTACT_SUPPORT_FAIL,
  CONTACT_SUPPORT_REQUEST,
  CONTACT_SUPPORT_SUCCESS,
  FORGOT_PASSWORD_FAIL,
  FORGOT_PASSWORD_REQUEST,
  FORGOT_PASSWORD_SUCCESS,
  GET_NOTIFICATION_PREF_SUCCESS,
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
  UPDATE_NOTIFICATION_PREF_SUCCESS,
  UPDATE_PASSWORD_FAIL,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PROFILE_FAIL,
  UPDATE_PROFILE_REQUEST,
  UPDATE_PROFILE_SUCCESS,
  UPDATE_UNIVERSITY_FAIL,
  UPDATE_UNIVERSITY_REQUEST,
  UPDATE_UNIVERSITY_SUCCESS,
  VERIFY_OTP_FAIL,
  VERIFY_OTP_REQUEST,
  VERIFY_OTP_SUCCESS,
} from "../Constants/UserConstants";
import { auth, googleProvider } from "../Config/firebase";
import { signInWithPopup } from "firebase/auth";

const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

axios.defaults.withCredentials = true;

// Login
export const LoginUser = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${BASE_URL}/api/auth/login`,
      { email, password },
      config
    );

  

    if (data.userId) {
      // MFA is enabled
      dispatch({
        type: LOGIN_SUCCESS,
        payload: {
          userId: data.userId,
          isMFAEnabled: true,
          isAuthenticated: true,
        },
      });
    } else {
      // MFA not enabled
      dispatch({
        type: LOGIN_SUCCESS,
        payload: {
          user: data.user,
          isMFAEnabled: false,
          isAuthenticated: true,
        },
      });
    }

    return data;
  } catch (error) {
    // Try to get error from backend response, fallback to generic
    const backendError = error.response?.data?.message || "Login failed. Please try again.";
    dispatch({
      type: LOGIN_FAIL,
      payload: backendError,
    });
  }
};


// SignIn Using Google

export const googleSignIn = (formData = null) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });

    const result = await signInWithPopup(auth, googleProvider);
    const firebaseUser = result.user;

    // If no formData provided, create a new one (login case)
    if (!formData) {
      formData = new FormData();
    }

    formData.append("email", firebaseUser.email);
    formData.append("password", firebaseUser.uid); // Used as identifier
    formData.append("photoUrl", firebaseUser.photoURL);
    formData.append("name", firebaseUser.displayName);

    const { data } = await axios.patch(
      `${BASE_URL}/api/auth/signInUsingGoogle`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      }
    );

    dispatch({
      type: LOGIN_SUCCESS,
      payload: data.user,
    });

    localStorage.setItem("token", data.token);
  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload:  error.response?.data?.error || error.response?.data?.message || error.message || "Login failed. Please try again.",
    });
  }
};




export const SignupUser = (formData) => async (dispatch) => {
  try {
    dispatch({ type: REGISTER_USER_REQUEST });

    const config = {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${BASE_URL}/api/auth/register`,
      formData,
      config
    );
    
    localStorage.setItem("fromSignup", "true");
    dispatch({
      type: REGISTER_USER_SUCCESS,
      payload: data.user,
    });
  } catch (error) {
    dispatch({
      type: REGISTER_USER_FAIL,
      payload:  error.response?.data?.error || error.response?.data?.message || error.message || "Registration failed. Please try again.",
    });
  }
};

// //load User
export const LoadUser = () => async (dispatch) => {
  try {
    dispatch({ type: LOAD_USER_REQUEST });

    const config = { withCredentials: true,credentials: "include",};
    const { data } = await axios.get(
      `${BASE_URL}/api/auth/userdetail`,
      config
    );

    dispatch({ type: LOAD_USER_SUCCESS, payload: data.user }); //becasue there is a token in the response
  } catch (error) {
    dispatch({ type: LOAD_USER_FAIL, payload: error.response?.data?.error || error.response?.data?.message || error.message || "Failed to load user data." });
  }
};

//Logout User
export const LogoutUser = () => async (dispatch) => {
  try {
    // Call the backend logout API
    await axios.get(`${BASE_URL}/api/auth/logout`, {
      withCredentials: true,
    });

    // Clear all relevant local storage keys
    localStorage.clear(); // or remove individual keys if you prefer

    // Clear session storage if used
    sessionStorage.clear();

    // Clear auth-related cookies
    document.cookie = "token=; Max-Age=0; path=/;";
    document.cookie = "connect.sid=; Max-Age=0; path=/;";
    // Add more cookies here if your app sets additional ones

    // Dispatch logout success
    dispatch({ type: LOGOUT_SUCCESS });
  } catch (error) {
    dispatch({
      type: LOGOUT_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "Logout failed",
    });
  }
};


// Forgot Password
export const forgotPassword = (email) => async (dispatch) => {
  try {
    dispatch({ type: FORGOT_PASSWORD_REQUEST });

    const config = { headers: { "Content-Type": "application/json" } };

    const { data } = await axios.post(
      `${BASE_URL}/api/auth/password/forgot`,
      email,
      config
    );

    dispatch({ type: FORGOT_PASSWORD_SUCCESS, payload: data.message });
  } catch (error) {
    dispatch({
      type: FORGOT_PASSWORD_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "Forgot password failed.",
    });
  }
};

// Reset password
export const resetPassword = (token, passwords) => async (dispatch) => {
  try {
    dispatch({ type: RESET_PASSWORD_REQUEST });

    const config = { headers: { "Content-Type": "application/json" } };

    const { data } = await axios.put(
      `${BASE_URL}/api/auth/password/reset/${token}`,
      passwords,
      config
    );

    dispatch({ type: RESET_PASSWORD_SUCCESS, payload: data.success });
  } catch (error) {
    if (typeof window !== 'undefined' && window.message) {
      window.message.error(error.response?.data?.message || 'Password reset failed');
    }
    dispatch({
      type: RESET_PASSWORD_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || 'Password reset failed',
    });
  }
};


// Verify OTP
export const verifyOtp = (userId, otp) => async (dispatch) => {
  try {
    dispatch({ type: VERIFY_OTP_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    };

    const { data } = await axios.post(
      '/api/mfa/verify-OTP',
      { userId, otp },
      config
    );

    dispatch({
      type: VERIFY_OTP_SUCCESS,
      payload: data.user,
    });
  } catch (error) {
    dispatch({
      type: VERIFY_OTP_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "OTP verification failed",
    });
    throw error;
  }
};
// Reset password
export const UpdateProfile = (formdata) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_PROFILE_REQUEST });

    const config = { headers: { "Content-Type": "multipart/form-data" } };

    const { data } = await axios.patch(
      `${BASE_URL}/api/auth/updateUser`,
      formdata,
      config
    );

    dispatch({ type: UPDATE_PROFILE_SUCCESS, payload: data.success });
  } catch (error) {
    dispatch({
      type: UPDATE_PROFILE_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "Profile update failed.",
    });
  }
};

//Clearing Errors
export const clearError = () => async (dispatch) => {
  dispatch({
    type: CLEAR_ERRORS,
  });
};

// Get current notification preference
export const getNotificationPreference = () => async (dispatch) => {
  const { data } = await axios.get(`${BASE_URL}/api/auth/notifications`);
  dispatch({ type: GET_NOTIFICATION_PREF_SUCCESS, payload: data.isNotificationsEnabled });
};

// Toggle notification preference
export const updateNotificationPreference = (isEnabled) => async (dispatch) => {
  const { data } = await axios.patch(`${BASE_URL}/api/auth/notifications`, { isNotificationsEnabled: isEnabled });
  if (data.success) {
    dispatch({ type: UPDATE_NOTIFICATION_PREF_SUCCESS, payload: data.isNotificationsEnabled });
  }
};

export const contactSupport =(formdata) => async (dispatch) => {
  try {
     dispatch({ type: CONTACT_SUPPORT_REQUEST });
    const config = { headers: { "Content-Type": "multipart/form-data" } };

    const { data } = await axios.post(
      `${BASE_URL}/api/auth/contactSupport`,
      formdata,
      config
    );

    if (data.success) {
      dispatch({ type: CONTACT_SUPPORT_SUCCESS, payload: data.message });
    }
  } catch (error) {
    dispatch({
      type: CONTACT_SUPPORT_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "Contact support failed.",
    });
  }
};

export const updateUserUniversity = (university) => async (dispatch) => {
  try {
      dispatch({ type: UPDATE_UNIVERSITY_REQUEST });
    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };
    await axios.patch(
      `${BASE_URL}/api/auth/update-university`,
      { university },
      config
    );
    dispatch({ type: UPDATE_UNIVERSITY_SUCCESS, payload: university });
  } catch (error) {
    console.error("Failed to update university:", error);
    dispatch({
      type: UPDATE_UNIVERSITY_FAIL,
      payload: error.response?.data?.error || error.response?.data?.message || error.message || "University update failed.",
    });
  }
};
