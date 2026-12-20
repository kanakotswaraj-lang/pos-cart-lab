import {
  addItem,
  updateItem,
  removeItem,
  calculateTotal,
  getItems,
  loadCart,
  clearCart,
  exportReceipt(), 
} from "./cart.js";

const cartListEl = document.getElementById("cartList");
const totalOutputEl = document.getElementById("totalOutput");
const clearBtn = document.getElementById("clearBtn");
const formEl = document.getElementById("addItemForm");
const nameInput = document.getElementById("itemName");
const priceInput = document.getElementById("itemPrice");
const qtyInput = document.getElementById("itemQty");

function renderCart() {
  const items = getItems();

  if (!cartListEl || !totalOutputEl) return;

  if (items.length === 0) {
    cartListEl.innerHTML = "<p>കാർട്ടിൽ സാധനങ്ങളൊന്നുമില്ല.</p>";
    totalOutputEl.textContent = "";
    return;
  }
  
const SHOP_NAME = "എന്റെ കട"; // ഇവിടെ നിങ്ങളുടെ കടയുടെ പേര് നൽകുക

export function exportReceipt() {
  if (items.length === 0) {
    return "കാർട്ടിൽ സാധനങ്ങളൊന്നുമില്ല.";
  }

  const today = new Date().toLocaleDateString("en-GB"); // DD-MM-YYYY
  const lines = items.map(
    (item) => `${item.name} (${item.qty} x ₹${item.price}) = ₹${item.lineTotal}`
  );
  const grandTotal = calculateTotal();

  return [
    SHOP_NAME,
    `തീയതി: ${today}`,
    "-------------------",
    ...lines,
    "-------------------",
    `ആകെ തുക: ₹${grandTotal}`,
  ].join("\n");
}

  cartListEl.innerHTML = "";

  items.forEach((item, index) => {
    const row = document.createElement("div");
    row.style.marginBottom = "8px";

    const text = document.createElement("span");
    text.textContent = `${item.name} (${item.qty} x ₹${item.price}) = ₹${item.lineTotal} `;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "എഡിറ്റ്";
    editBtn.addEventListener("click", () => {
      const newName = prompt("പുതിയ പേര്:", item.name);
      if (newName === null) return;

      const newPrice = Number(prompt("പുതിയ വില (₹):", item.price));
      const newQty = Number(prompt("പുതിയ എണ്ണം:", item.qty));

      if (!newName.trim() || Number.isNaN(newPrice) || newPrice <= 0 || Number.isNaN(newQty) || newQty <= 0) {
        alert("ശരിയായ വിവരങ്ങൾ നൽകുക.");
        return;
      }

      updateItem(index, newName.trim(), newPrice, newQty);
      renderCart();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "റിമോവ്";
    removeBtn.style.marginLeft = "4px";
    removeBtn.addEventListener("click", () => {
      removeItem(index);
      renderCart();
    });

    row.appendChild(text);
    row.appendChild(editBtn);
    row.appendChild(removeBtn);
    cartListEl.appendChild(row);
  });

  totalOutputEl.textContent = `ആകെ തുക: ₹${calculateTotal()}`;
}

loadCart();
renderCart();

if (formEl) {
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput?.value.trim() || "";
    const price = Number(priceInput?.value);
    const qty = Number(qtyInput?.value);

    if (!name || Number.isNaN(price) || price <= 0 || Number.isNaN(qty) || qty <= 0) {
      return;
    }

    addItem(name, price, qty);
    renderCart();
    formEl.reset();
    
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    clearCart();
    renderCart();
  });
}
const whatsappBtn = document.getElementById("whatsappBtn");
const phoneInput = document.getElementById("customerPhone");
const sendToPhoneBtn = document.getElementById("sendToPhoneBtn");

function normalizeIndianPhone(rawPhone) {
  let digits = (rawPhone || "").replace(/\D/g, "");

  // മുന്നിലെ 0 (അല്ലെങ്കിൽ 00) ഒഴിവാക്കുക
  digits = digits.replace(/^0+/, "");

  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length >= 11 && digits.length <= 15) {
    return digits;
  }
  return "";
}


function openWhatsApp(phoneDigits = "") {
  const items = getItems();
  if (items.length === 0) {
    alert("ഷെയർ ചെയ്യാൻ കാർട്ടിൽ സാധനങ്ങളില്ല.");
    return;
  }

  const receiptText = exportReceipt();
  const encodedText = encodeURIComponent(receiptText);
  const whatsappUrl = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodedText}`
    : `https://wa.me/?text=${encodedText}`;

  const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = whatsappUrl;
  }
}

if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    openWhatsApp();
  });
}

if (sendToPhoneBtn) {
  sendToPhoneBtn.addEventListener("click", () => {
    const cleanPhone = normalizeIndianPhone(phoneInput?.value);
    if (!cleanPhone) {
      alert("ശരിയായ 10 അക്ക ഫോൺ നമ്പർ നൽകുക.");
      phoneInput?.focus();
      return;
    }

    openWhatsApp(cleanPhone);
  });
}
