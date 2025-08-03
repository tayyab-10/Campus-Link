import axios from "axios";

export const useSocietyMembers = () => {
  const API_URL = process.env.REACT_APP_BACKEND_URL
  const getSocietyMembers = async (societyId) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/societies/getMembersOfSociety/${societyId}`,
        { withCredentials: true }
      );
      const data = response.data;
      return data;
    } catch (error) {
      console.error("Error fetching society members: ", error);
    }
  };

  return { getSocietyMembers };
};
