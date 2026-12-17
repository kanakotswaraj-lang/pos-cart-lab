const STORAGE_KEY = "pos_cart_items";

// ആദ്യം localStorage-ൽ സേവ് ചെയ്ത ഡാറ്റയുണ്ടോ എന്ന് നോക്കുന്നു; ഇല്ലെങ്കിൽ []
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

export function clearCart() {
  items = [];
  localStorage.removeItem(STORAGE_KEY);
}

export function addItem(name, price, qty = 1) {
  const lineTotal = price * qty;
  items.push({ name, price, qty, lineTotal });
  saveCart(); // ഓരോ ഐറ്റം ചേർക്കുമ്പോഴും സേവ് ചെയ്യുന്നു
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
