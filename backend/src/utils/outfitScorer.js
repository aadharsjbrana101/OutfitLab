const NEUTRALS = new Set(["black", "white", "grey", "gray", "beige", "cream", "navy", "denim", "brown", "khaki"]);

const HARMONY_PAIRS = [
  ["black", "white"],
  ["black", "blue"],
  ["white", "blue"],
  ["navy", "beige"],
  ["navy", "white"],
  ["olive", "black"],
  ["olive", "beige"],
  ["burgundy", "black"],
  ["brown", "cream"],
];

function scoreColor(items) {
  const colors = items.map((i) => (i.color || "").trim().toLowerCase()).filter(Boolean);
  if (colors.length <= 1) return 1.6;

  const nonNeutrals = [...new Set(colors.filter((c) => !NEUTRALS.has(c)))];
  if (nonNeutrals.length === 0) return 1.9;
  if (nonNeutrals.length === 1) return 1.85;

  const hasPair = HARMONY_PAIRS.some(
    ([a, b]) => colors.includes(a) && colors.includes(b)
  );
  if (nonNeutrals.length === 2 && hasPair) return 1.75;
  if (nonNeutrals.length === 2) return 1.5;
  return 1.15;
}

function scoreStyle(items) {
  const styles = items.map((i) => (i.style || "casual").trim().toLowerCase());
  const unique = new Set(styles);
  if (unique.size === 1) return 1.9;
  if (unique.size === 2 && !unique.has("formal")) return 1.7;
  if (unique.has("formal") && unique.has("sports")) return 0.9;
  return 1.45;
}

function scoreWeather(items, weather) {
  const w = (weather || "mild").toLowerCase();
  const categories = items.map((i) => (i.category || "").toLowerCase());
  const seasons = items.map((i) => (i.season || "all-season").toLowerCase());
  const hasJacket = categories.some((c) => c.includes("jacket") || c.includes("outerwear"));

  if (w.includes("cold") || w.includes("rain")) {
    if (hasJacket) return 1.9;
    return 1.15;
  }
  if (w.includes("hot") || w.includes("summer")) {
    if (hasJacket || seasons.some((s) => s === "winter")) return 1.1;
    return 1.9;
  }
  return 1.75;
}

function scoreOccasion(items, occasion) {
  const occ = (occasion || "casual").toLowerCase();
  const styles = items.map((i) => (i.style || "casual").toLowerCase());

  if (occ.includes("formal") || occ.includes("office")) {
    if (styles.includes("formal") || styles.includes("smart casual")) return 1.85;
    if (styles.includes("sports")) return 0.95;
    return 1.35;
  }
  if (occ.includes("sport") || occ.includes("outdoor")) {
    if (styles.includes("sports") || styles.includes("casual")) return 1.85;
    if (styles.includes("formal")) return 1.0;
    return 1.5;
  }
  return 1.8;
}

function scoreCompleteness(items) {
  const cats = items.map((i) => (i.category || "").toLowerCase());
  const hasTop = cats.some((c) => c.includes("top") || c.includes("shirt"));
  const hasBottom = cats.some((c) => c.includes("bottom") || c.includes("pant") || c.includes("jean"));
  const hasShoes = cats.some((c) => c.includes("shoe"));
  const hasAccessory = cats.some((c) => c.includes("accessor"));

  let score = 0.4;
  if (hasTop) score += 0.5;
  if (hasBottom) score += 0.5;
  if (hasShoes) score += 0.4;
  if (hasAccessory) score += 0.2;
  return Math.min(2.0, Number(score.toFixed(2)));
}

export function evaluateOutfit(items, occasion, weather) {
  const C = scoreColor(items);
  const T = scoreStyle(items);
  const W = scoreWeather(items, weather);
  const O = scoreOccasion(items, occasion);
  const K = scoreCompleteness(items);

  const overallScore = Number((C + T + W + O + K).toFixed(1));
  const colorOutOfTen = Number((C * 5).toFixed(1));
  const styleOutOfTen = Number((T * 5).toFixed(1));
  const weatherOutOfTen = Number((W * 5).toFixed(1));
  const occasionOutOfTen = Number((O * 5).toFixed(1));
  const completenessOutOfTen = Number((K * 5).toFixed(1));

  const suggestions = [];
  const cats = items.map((i) => (i.category || "").toLowerCase());

  if (!cats.some((c) => c.includes("jacket")) && (weather.toLowerCase().includes("cold") || weather.toLowerCase().includes("rain"))) {
    suggestions.push("Add a jacket or outerwear layer for colder or rainy weather.");
  }
  if (!cats.some((c) => c.includes("accessor"))) {
    suggestions.push("Consider adding a watch or subtle accessory to elevate the outfit.");
  }
  if (!cats.some((c) => c.includes("shoe"))) {
    suggestions.push("Include footwear to complete the full silhouette.");
  }
  if (styleOutOfTen < 7.5) {
    suggestions.push(`Align item styles more closely for a ${occasion} setting.`);
  }
  if (suggestions.length === 0) {
    suggestions.push("Well-balanced look! Ready to save and wear.");
  }

  const verdict =
    overallScore >= 8.5
      ? "Great Choice"
      : overallScore >= 7.0
      ? "Good Match"
      : "Needs Refinement";

  const feedback = `${verdict} (${overallScore}/10): Balanced colour palette for ${occasion.toLowerCase()} wear in ${weather.toLowerCase()} weather.`;

  return {
    verdict,
    overallScore,
    colorOutOfTen,
    styleOutOfTen,
    weatherOutOfTen,
    occasionOutOfTen,
    completenessOutOfTen,
    feedback,
    suggestions,
  };
}
