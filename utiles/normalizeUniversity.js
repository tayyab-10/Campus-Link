function normalizeUniversityName(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[\s]+/g, " ") // normalize multiple spaces
    .trim();
}
module.exports=normalizeUniversityName