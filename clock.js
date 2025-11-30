// Листание товаров стрелками
document.addEventListener("DOMContentLoaded", () => {
  const productsRow = document.getElementById("productsRow");
  document.getElementById("prev").addEventListener("click", () => {
    productsRow.scrollBy({ left: -300, behavior: "smooth" });
  });
  document.getElementById("next").addEventListener("click", () => {
    productsRow.scrollBy({ left: 300, behavior: "smooth" });
  });
});