import { api } from "./client";

export function getOutfits() {
  return api("/outfits");
}

export function analyzeOutfit(payload) {
  return api("/outfits/analyze", { method: "POST", body: payload });
}

export function saveOutfit(payload) {
  return api("/outfits", { method: "POST", body: payload });
}

export function deleteOutfit(id) {
  return api(`/outfits/${id}`, { method: "DELETE" });
}
