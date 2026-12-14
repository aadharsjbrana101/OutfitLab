const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return null;
}

export function validateClothing(body) {
  const { name, category } = body ?? {};
  if (typeof name !== "string" || typeof category !== "string") {
    return "Name and category must be text";
  }
  if (name.trim().length < 2) {
    return "Clothing name must be at least 2 characters";
  }
  if (category.trim().length < 2) {
    return "Category must be at least 2 characters";
  }
  return null;
}

export function validateCategory(body) {
  const { name, status } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Category name must be at least 2 characters";
  }
  if (status && !["active", "inactive"].includes(status)) {
    return "Status must be active or inactive";
  }
  return null;
}

export function validateOutfit(body) {
  const { name, itemIds, occasion, weather } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Outfit name must be at least 2 characters";
  }
  if (!Array.isArray(itemIds) || itemIds.length === 0) {
    return "Select at least one clothing item";
  }
  if (typeof occasion !== "string" || !occasion.trim()) {
    return "Occasion is required";
  }
  if (typeof weather !== "string" || !weather.trim()) {
    return "Weather condition is required";
  }
  return null;
}

export function validateUserUpdate(body) {
  const { name, email, role, status } = body ?? {};
  if (name !== undefined && (typeof name !== "string" || name.trim().length < 2)) {
    return "Name must be at least 2 characters";
  }
  if (email !== undefined && (typeof email !== "string" || !EMAIL_REGEX.test(email.trim()))) {
    return "Email is not valid";
  }
  if (role !== undefined && !["user", "admin"].includes(role)) {
    return "Role must be user or admin";
  }
  if (status !== undefined && !["active", "inactive"].includes(status)) {
    return "Status must be active or inactive";
  }
  return null;
}
