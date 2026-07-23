import axios from "axios";
import { useDispatch } from "react-redux";
import { createChannel } from "../Actions/ChannelActions";

export const useChannel = ({ societyId }) => {

  const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

  const dispatch = useDispatch();
  

  const addChannel = async (values) => {
  try {
    await dispatch(createChannel(societyId, values));
    return { success: true };
  } catch (error) {
    console.error("Error creating channel:", error);
    return { success: false, error };
  }
};

  const getChannels = async () => {
    try {
      const config = {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
        credentials: "include",
      };

      const { data } = await axios.get(
        `${BASE_URL}/api/channels/getAllChannels/${societyId}`,
        config
      );

      return data.data;
    } catch (error) {
      return {
        error:
          error.response && error.response.data
            ? error.response.data.error
            : error.message,
      };
    }
  };

  return { addChannel, getChannels };
};
