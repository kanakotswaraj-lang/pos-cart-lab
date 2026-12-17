import { addItem, exportReceipt } from "./cart.js";

addItem("ചായ", 15, 2);
addItem("ബൺ", 10, 3);
addItem("പരിപ്പ് വട", 10, 3);
addItem("ദോശ", 10, 3);

const outputEl = document.getElementById("billOutput");
if (outputEl) {
  outputEl.textContent = exportReceipt();
}
