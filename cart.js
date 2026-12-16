const CART_STORAGE_KEY = "cart";

/** Read the cart array safely from localStorage. */
function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Persist the cart array to localStorage. */
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

/** Remove all items from cart storage. */
function clearCartStorage() {
  localStorage.removeItem(CART_STORAGE_KEY);
}

/** Calculate total price for all items currently in the cart. */
function calculateCartTotal(cart) {
  return cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
}

/** Validate that a table number is a positive whole number (>= 1). */
function validateTableNumber(rawValue) {
  const trimmed = String(rawValue ?? "").trim();
  if (!trimmed) {
    return { valid: false, tableNumber: null, error: "Please enter a table number." };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false, tableNumber: null, error: "Table number must be a positive whole number." };
  }
  const tableNumber = Number(trimmed);
  if (tableNumber < 1) {
    return { valid: false, tableNumber: null, error: "Table number must be 1 or greater." };
  }
  return { valid: true, tableNumber, error: "" };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getCart,
    saveCart,
    clearCartStorage,
    calculateCartTotal,
    validateTableNumber,
  };
}
