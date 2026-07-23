import axios from "axios";

export const useSocietyMembers = () => {
  const BASE_URL =
  process.env.REACT_APP_DEVELOPMENT === "development"
    ? process.env.REACT_APP_LOCAL_DEV_URL
    : process.env.REACT_APP_PROD_DEV_URL;

  const getSocietyMembers = async (societyId) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/api/societies/getMembersOfSociety/${societyId}`,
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
