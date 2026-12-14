const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export function validateClothing({ name, category }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Clothing name must be at least 2 characters";
  }
  if (!category || category.trim().length < 2) {
    errors.category = "Please choose a category";
  }
  return errors;
}

export function validateCategory({ name }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Category name must be at least 2 characters";
  }
  return errors;
}

export function validateOutfit({ name, itemIds }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Outfit name must be at least 2 characters";
  }
  if (!Array.isArray(itemIds) || itemIds.length === 0) {
    errors.items = "Select at least one clothing item";
  }
  return errors;
}
