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
