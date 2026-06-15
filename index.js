const minusButtons = document.querySelectorAll(".minus");
const plusButtons = document.querySelectorAll(".plus");
const totalSum = document.querySelector("#sum");
const deleteButtons = document.querySelectorAll(".btn-primary");
const quantityElements = document.querySelectorAll(".x");
const prices = document.querySelectorAll(".price");
const cards = document.querySelectorAll(".card");

// Bouton "+"
plusButtons.forEach((button, i) => {
  button.addEventListener("click", () => {
    const currentQty = Number(quantityElements[i].textContent);
    quantityElements[i].textContent = currentQty + 1;

    totalSum.textContent =
      Number(totalSum.textContent) + Number(prices[i].textContent);
  });
});

// Bouton "-"
minusButtons.forEach((button, i) => {
  button.addEventListener("click", () => {
    const currentQty = Number(quantityElements[i].textContent);

    if (currentQty > 0) {
      quantityElements[i].textContent = currentQty - 1;

      totalSum.textContent =
        Number(totalSum.textContent) - Number(prices[i].textContent);
    }
  });
});

// Bouton de suppression
deleteButtons.forEach((button, i) => {
  button.addEventListener("click", () => {
    const currentQty = Number(quantityElements[i].textContent);

    // Retire la valeur du produit du total avant de supprimer
    totalSum.textContent =
      Number(totalSum.textContent) - currentQty * Number(prices[i].textContent);

    cards[i].remove();
  });
});