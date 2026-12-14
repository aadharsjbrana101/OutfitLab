import { api } from "./client";

export function getCategories({ search = "", status = "" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status && status !== "all") params.set("status", status);
  const query = params.toString() ? `?${params.toString()}` : "";
  return api(`/categories${query}`);
}

export function createCategory(data) {
  return api("/categories", { method: "POST", body: data });
}

export function updateCategory(id, data) {
  return api(`/categories/${id}`, { method: "PUT", body: data });
}

export function deleteCategory(id) {
  return api(`/categories/${id}`, { method: "DELETE" });
}
