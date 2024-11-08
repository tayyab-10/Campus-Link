import axios from "axios";
import { SAVE_RESPONSE_FAIL, SAVE_RESPONSE_REQUEST, SAVE_RESPONSE_SUCCESS } from "../Constants/ResponseConstants";

const backendUrl = "https://campus-link-hbro.onrender.com";


axios.defaults.withCredentials = true;

export const saveFormResponse = (formId,Responses) => async (dispatch) => {
  try {
    dispatch({ type: SAVE_RESPONSE_REQUEST });

    const config = {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${backendUrl}/api/formResponses/forms/${formId}/userResponse`,
      {Responses},
      config
    );

    dispatch({
      type: SAVE_RESPONSE_SUCCESS,
      payload: data.form,
    });
  } catch (error) {
    dispatch({
      type: SAVE_RESPONSE_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};