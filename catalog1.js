const unitValue = 100;
const extraValue = 10;
function getResult(quantityText, unitValue, extraValue) {
  if (quantityText.trim() === "") {
    return "Ошибка: укажите количество";
  }
  
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) {
    return "Ошибка: введите число"
  }

  if (quantity <= 0) {
    return "Ошибка: нужно положительное целое количество"
  }

  if (!Number.isInteger(quantity)) {
    return "Ошибка: нужно положительное целое количество"
  }
  const totalTime = unitValue * quantity + extraValue;
  return "Итого: " + totalTime + " минут"
}

console.log("Форма запущена");

const result = document.querySelector("#result");
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();


const quantityText = document.querySelector("#quantity").value;

console.log(quantityText);
console.log(typeof quantityText);

const select = document.querySelector("#item");
const itemName = select.options[select.selectedIndex].text;

const message = getResult(quantityText, unitValue, extraValue)

console.log(message);
result.textContent = message;
result.textContent = itemName + ". " + message;
});
