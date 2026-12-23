// Show a personalised message when the form is submitted
const form = document.getElementById("form");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the page from reloading
  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("cat").value;
  message.textContent = "Thank you, " + name + ". You are registered for " + category + ".";
});

// Remove the message when the form is cleared
form.addEventListener("reset", function () {
  message.textContent = "";
});
