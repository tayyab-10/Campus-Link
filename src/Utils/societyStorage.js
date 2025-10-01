export const setSelectedSociety = (id) => {
  localStorage.setItem("selectedSocietyId", id);
};

export const setAvailableTeamId = (id) => {
  localStorage.setItem("leadTeamId", id);
};

export const getSelectedSociety = () => {
  return localStorage.getItem("selectedSocietyId");
};

export const getAvailableTeamId = () => {
  return localStorage.getItem("leadTeamId");
};

export const clearSelectedSociety = () => {
  localStorage.removeItem("selectedSocietyId");
};

export const clearAvailableTeamId = () => {
  localStorage.removeItem("leadTeamId");
};