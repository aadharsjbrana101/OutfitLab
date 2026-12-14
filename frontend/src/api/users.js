import { api } from "./client";

export function getAdminOverview() {
  return api("/users/overview");
}

export function getUsers({ search = "", role = "all", status = "all" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (role && role !== "all") params.set("role", role);
  if (status && status !== "all") params.set("status", status);
  const query = params.toString() ? `?${params.toString()}` : "";
  return api(`/users${query}`);
}

export function getUserById(id) {
  return api(`/users/${id}`);
}

export function updateUser(id, data) {
  return api(`/users/${id}`, { method: "PUT", body: data });
}

export function deleteUser(id) {
  return api(`/users/${id}`, { method: "DELETE" });
}
