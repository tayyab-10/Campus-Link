export const setSelectedSociety = (id) => {
  localStorage.setItem("selectedSocietyId", id);
};

export const getSelectedSociety = () => {
  return localStorage.getItem("selectedSocietyId");
};

export const clearSelectedSociety = () => {
  localStorage.removeItem("selectedSocietyId");
};