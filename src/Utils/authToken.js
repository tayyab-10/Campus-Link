import axios from "axios";

const TOKEN_KEY = "campusLinkToken";

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    localStorage.removeItem(TOKEN_KEY);
    delete axios.defaults.headers.common.Authorization;
  }
};

export const clearAuthToken = () => setAuthToken(null);

/** Restore Authorization header after page refresh (cross-origin cookies often fail in prod). */
export const hydrateAuthToken = () => {
  const token = getStoredToken();
  if (token) {
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
  return token;
};
