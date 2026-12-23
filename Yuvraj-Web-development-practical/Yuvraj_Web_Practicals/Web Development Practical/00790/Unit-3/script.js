// The button adds or removes the highlight on the card
const card = document.getElementById("card");
const button = document.getElementById("highlight");

button.addEventListener("click", function () {
  const on = card.classList.toggle("selected");
  button.textContent = on ? "Remove highlight" : "Highlight card";
});
