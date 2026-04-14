const countValue = document.querySelector("#count-value");
const countMessage = document.querySelector("#count-message");
const decreaseBtn = document.querySelector("#decrease-btn");
const resetBtn = document.querySelector("#reset-btn");
const increaseBtn = document.querySelector("#increase-btn");
const billInput = document.querySelector("#bill-input");
const tipInput = document.querySelector("#tip-input");
const calculateBtn = document.querySelector("#calculate-btn");
const tipAmount = document.querySelector("#tip-amount");
const totalAmount = document.querySelector("#total-amount");

let count = 0; // let is used because this value changes over time.

function updateCounter() {
  countValue.textContent = count; // textContent safely replaces visible text inside the element.

  if (count > 0) {
    countMessage.textContent = "The plan is moving forward.";
  } else if (count < 0) {
    countMessage.textContent = "The counter has entered chaos.";
  } else {
    countMessage.textContent = "The count is balanced.";
  }
}

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

decreaseBtn.addEventListener("click", () => {
  count -= 1;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});

increaseBtn.addEventListener("click", () => {
  count += 1;
  updateCounter();
});

calculateBtn.addEventListener("click", () => {
  const bill = Number(billInput.value); // Input values are strings, so Number converts them for math.
  const tipPercent = Number(tipInput.value);

  if (bill <= 0 || tipPercent < 0) {
    tipAmount.textContent = "$0.00";
    totalAmount.textContent = "$0.00";
    return;
  }

  const tip = bill * (tipPercent / 100); // Break the calculation into steps so it stays readable.
  const total = bill + tip;

  tipAmount.textContent = formatCurrency(tip);
  totalAmount.textContent = formatCurrency(total);
});

updateCounter(); // Paint the initial state once.
