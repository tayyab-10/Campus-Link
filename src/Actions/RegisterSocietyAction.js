import axios from "axios";
import { REGISTER_SOCIETY_REQUEST, REGISTER_SOCIETY_REQUEST_FAIL, REGISTER_SOCIETY_REQUEST_SUCCESS } from "../Constants/SocietyConstants";


const backendUrl = "https://campus-link-hbro.onrender.com";


export const RegisterSocietyRequest = (formdata) => async (dispatch) => {
  try {
    dispatch({ type: REGISTER_SOCIETY_REQUEST });

    const config = {
      headers: {  "Content-Type": "multipart/form-data" },
      withCredentials: true,
      credentials: "include",
    };

    const { data } = await axios.post(
      `${backendUrl}/api/Society/createSocietyRequest`,
      formdata,
      config
    );

    dispatch({
      type: REGISTER_SOCIETY_REQUEST_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: REGISTER_SOCIETY_REQUEST_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.error
          : error.message,
    });
  }
};