import { addItem, exportReceipt, loadCart, clearCart } from "./cart.js";

const outputEl = document.getElementById("billOutput");
const clearBtn = document.getElementById("clearBtn");
const formEl = document.getElementById("addItemForm");
const nameInput = document.getElementById("itemName");
const priceInput = document.getElementById("itemPrice");
const qtyInput = document.getElementById("itemQty");

function renderBill() {
  if (outputEl) {
    outputEl.textContent = exportReceipt();
  }
}

loadCart();
renderBill();

if (formEl) {
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    const qty = Number(qtyInput.value);

    if (!name || price <= 0 || qty <= 0) return;

    addItem(name, price, qty);
    renderBill();
    formEl.reset();
    qtyInput.value = "1";
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    clearCart();
    renderBill();
  });
}
