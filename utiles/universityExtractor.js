exports.extractUniversityName = (ocrTextRaw) => {
  if (!ocrTextRaw || typeof ocrTextRaw !== "string") {
    console.log("❌ No valid OCR text received.");
    return null;
  }

  const ocrText = ocrTextRaw.trim();
  const lines = ocrText.split("\n").map(line => line.trim()).filter(Boolean);

  console.log("📄 OCR Lines:", lines);

  const uniIndex = lines.findIndex(line => line.toUpperCase().includes("UNIVERSITY"));

  if (uniIndex !== -1) {
    const universityLine1 = lines[uniIndex];
    const universityLine2 = lines[uniIndex + 1] || "";
    const fullUniversityName = `${universityLine1} ${universityLine2}`.trim();

    console.log("🏫 Detected University Name:", fullUniversityName);
    return fullUniversityName;
  }

  // Fallback: return first 2 lines
  const fallback = lines.slice(0, 2).join(" ");
  console.log("⚠️ Using fallback university name:", fallback);
  return fallback;
};
