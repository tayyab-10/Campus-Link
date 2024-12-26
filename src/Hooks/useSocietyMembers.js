import axios from "axios";

export const useSocietyMembers = () => {
  const API_URL = "https://campus-link-hbro.onrender.com"; // Replace with your server URL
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
