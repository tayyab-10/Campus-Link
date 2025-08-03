import axios from "axios";
import { CLEAR_ERRORS, CREATE_FORM_FAIL, CREATE_FORM_REQUEST, CREATE_FORM_SUCCESS, DELETE_FORM_FAIL, DELETE_FORM_REQUEST, DELETE_FORM_SUCCESS, GET_ALL_FORM_FAIL, GET_ALL_FORM_REQUEST, GET_ALL_FORM_SUCCESS, GET_FORM_FAIL, GET_FORM_REQUEST, GET_FORM_SUCCESS, UPDATE_FORM_FAIL, UPDATE_FORM_REQUEST, UPDATE_FORM_SUCCESS } from "../Constants/Formconstants";


// Create Form
export const createForm = (formdata) => async (dispatch) => {
    try {
      dispatch({ type: CREATE_FORM_REQUEST });
  
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      };
  
      const { data } = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/api/form/createform`,
        formdata,
        config
      );
      dispatch({ type: CREATE_FORM_SUCCESS, payload: data.formId  }); 
    } catch (error) {
      dispatch({ type: CREATE_FORM_FAIL, payload: error.response.data.error });
    }
  };

  export const fetchFormById = (id) => async (dispatch) => {
    try {
      dispatch({ type: GET_FORM_REQUEST });
      
      const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/form/forms/${id}`);
      
      dispatch({
        type: GET_FORM_SUCCESS,
        payload: data.form,
      });
    } catch (error) {
      dispatch({
        type: GET_FORM_FAIL,
        payload: error.response && error.response.data.message 
          ? error.response.data.message 
          : error.message,
      });
    }
  };

export const fetchFormBySocietyId = (societyId) => async (dispatch) => {
  try {
    dispatch({ type: GET_FORM_REQUEST });

    const { data } = await axios.get(
      `${process.env.REACT_APP_BACKEND_URL}/api/form/get-form-by-SocietyId/${societyId}`
    );

    dispatch({ type: GET_FORM_SUCCESS, payload: data.form });
  } catch (error) {
    dispatch({
      type: GET_FORM_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};



  export const updateFormById = (formId, updatedFormData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_FORM_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    };

    const { data } = await axios.put(
      `${process.env.REACT_APP_BACKEND_URL}/api/form/update-Society-form/${formId}`,
      updatedFormData,
      config
    );

    dispatch({
      type: UPDATE_FORM_SUCCESS,
      payload: data.form,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_FORM_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const DeleteFormById = (formId) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_FORM_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    };

    const { data } = await axios.delete(
      `${process.env.REACT_APP_BACKEND_URL}/api/form/delete-Society-form/${formId}`,
      config
    );

    dispatch({
      type: DELETE_FORM_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: DELETE_FORM_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};



  // export const GetAllForms = () => async (dispatch) => {
  //   try {
  //     dispatch({ type:  GET_ALL_FORM_REQUEST});
      
  //     const { data } = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/form/forms`);
      
  //     dispatch({
  //       type: GET_ALL_FORM_SUCCESS,
  //       payload: data,
  //     });
  //   } catch (error) {
  //     dispatch({
  //       type: GET_ALL_FORM_FAIL,
  //       payload: error.response && error.response.data.message 
  //         ? error.response.data.message 
  //         : error.message,
  //     });
  //   }
  // };


  //Clearing Errors
export const clearError = () => async (dispatch) => {
  dispatch({
    type: CLEAR_ERRORS,
  });
};
