let amount = document.getElementById("billAmount");
let tipPercentage = document.getElementById("tipPercentage");
let button = document.getElementById("calculateBtn");
let total = document.querySelector("span");

button.addEventListener("click", function () {
  let finalAmount =
    Number(amount.value) * (1 + Number(tipPercentage.value) / 100);
  total.innerText = finalAmount.toFixed(2);
});
