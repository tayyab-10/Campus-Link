import axios from "axios";
import { useDispatch } from "react-redux";
import { createChannel } from "../Actions/ChannelActions";

export const useChannel = ({ societyId }) => {
  const backendUrl = process.env.REACT_APP_BACKEND_URL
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
        `${backendUrl}/api/channels/getAllChannels/${societyId}`,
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
