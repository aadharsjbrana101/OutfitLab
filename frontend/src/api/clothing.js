import { api } from "./client";

export function getClothing({ category = "", search = "" } = {}) {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category", category);
  if (search) params.set("search", search);
  const query = params.toString() ? `?${params.toString()}` : "";
  return api(`/clothing${query}`);
}

export function createClothing(data) {
  return api("/clothing", { method: "POST", body: data });
}

export function updateClothing(id, data) {
  return api(`/clothing/${id}`, { method: "PUT", body: data });
}

export function deleteClothing(id) {
  return api(`/clothing/${id}`, { method: "DELETE" });
}
