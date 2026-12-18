const STORAGE_KEY = "pos_cart_items";

let items = loadFromStorage();

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function loadCart() {
  items = loadFromStorage();
  return items;
}

export function getItems() {
  return items;
}

export function clearCart() {
  items = [];
  localStorage.removeItem(STORAGE_KEY);
}

export function addItem(name, price, qty = 1) {
  const lineTotal = price * qty;
  items.push({ name, price, qty, lineTotal });
  saveCart();
}

export function updateItem(index, name, price, qty) {
  if (index < 0 || index >= items.length) return;
  const lineTotal = price * qty;
  items[index] = { name, price, qty, lineTotal };
  saveCart();
}

export function removeItem(index) {
  if (index < 0 || index >= items.length) return;
  items.splice(index, 1);
  saveCart();
}

export function calculateTotal() {
  return items.reduce((sum, item) => sum + item.lineTotal, 0);
}

export function exportReceipt() {
  if (items.length === 0) {
    return "കാർട്ടിൽ സാധനങ്ങളൊന്നുമില്ല.";
  }

  const lines = items.map(
    (item) => `${item.name} (${item.qty} x ₹${item.price}) = ₹${item.lineTotal}`
  );
  const grandTotal = calculateTotal();
  return `${lines.join("\n")}\n-------------------\nആകെ തുക: ₹${grandTotal}`;
}
