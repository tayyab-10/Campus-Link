exports.extractUniversityName = (ocrTextRaw) => {
  if (!ocrTextRaw || typeof ocrTextRaw !== "string") {
    return null;
  }

  const ocrText = ocrTextRaw.trim();
  const lines = ocrText.split("\n").map(line => line.trim()).filter(Boolean);


  const uniIndex = lines.findIndex(line => line.toUpperCase().includes("UNIVERSITY"));

  if (uniIndex !== -1) {
    const universityLine1 = lines[uniIndex];
    const universityLine2 = lines[uniIndex + 1] || "";
    const fullUniversityName = `${universityLine1} ${universityLine2}`.trim();

    return fullUniversityName;
  }

  // Fallback: return first 2 lines
  const fallback = lines.slice(0, 2).join(" ");
  return fallback;
};
