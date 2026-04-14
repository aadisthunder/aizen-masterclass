import { getCart } from "./cart.js";
import { renderCartItems } from "./ui.js";

const cartList = document.querySelector("#cart-list");
const checkoutForm = document.querySelector("#checkout-form");
const nameInput = document.querySelector("#name-input");
const emailInput = document.querySelector("#email-input");
const checkoutStatus = document.querySelector("#checkout-status");

cartList.innerHTML = renderCartItems(getCart());

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !email.includes("@")) { // Simple validation is enough here before learning fuller validation patterns.
    checkoutStatus.textContent = "Enter a valid name and email before checkout.";
    return;
  }

  checkoutStatus.textContent = "Checkout complete. The cart obeyed the plan.";
  checkoutForm.reset();
});
