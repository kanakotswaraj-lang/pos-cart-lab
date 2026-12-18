import { addItem, exportReceipt, loadCart, clearCart } from "./cart.js";

const outputEl = document.getElementById("billOutput");
const clearBtn = document.getElementById("clearBtn");

function renderBill() {
  if (outputEl) {
    outputEl.textContent = exportReceipt();
  }
}

const existingItems = loadCart();

if (existingItems.length === 0) {
  addItem("ചായ", 15, 2);
  addItem("ബൺ", 10, 3);
  addItem("പരിപ്പ് വട", 10, 3);
  addItem("ദോശ", 10, 3);
}

renderBill();

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    clearCart();
    renderBill();
  });
}
