const planSelect = document.querySelector("#planSelect");
const monthsSelect = document.querySelector("#monthsSelect");
const personalTrainer = document.querySelector("#personalTrainer");
const calculateButton = document.querySelector("#calculateButton");
const priceResult = document.querySelector("#priceResult");

function calculatePrice() {
  const monthlyPrice = Number(planSelect.value);
  const months = Number(monthsSelect.value);

  let total = monthlyPrice * months;

  if (personalTrainer.checked) {
    total = total + (40 * months);
  }

  if (months === 3) {
    total = total * 0.95;
  } else if (months === 6) {
    total = total * 0.90;
  }

  priceResult.textContent = "სულ გადასახდელია: " + total.toFixed(2) + " ₾";
}

calculateButton.addEventListener("click", calculatePrice);


const planPrices = [60, 90, 130];
const allPlansTotal = planPrices.reduce((sum, price) => sum + price, 0);
console.log("აბონემენტების ფასების ჯამი:", allPlansTotal);
