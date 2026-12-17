import { addItem, exportReceipt, loadCart } from "./cart.js";

const existingItems = loadCart();

// ആദ്യമായി തുറക്കുമ്പോൾ കാർട്ട് ഒഴിഞ്ഞിരിക്കുകയാണെങ്കിൽ മാത്രം സാമ്പിൾ ഐറ്റംസ് ചേർക്കുന്നു
if (existingItems.length === 0) {
  addItem("ചായ", 15, 2);
  addItem("ബൺ", 10, 3);
  addItem("പരിപ്പ് വട", 10, 3);
  addItem("ദോശ", 10, 3);
}

const outputEl = document.getElementById("billOutput");
if (outputEl) {
  outputEl.textContent = exportReceipt();
}
