const items = [];

export function addItem(name, price, qty = 1) {
  const lineTotal = price * qty;
  items.push({ name, price, qty, lineTotal });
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
