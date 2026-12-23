const result = document.getElementById("result");

function calculate(operation) {
  const first = document.getElementById("a").value;
  const second = document.getElementById("b").value;

  if (first === "" || second === "") {
    result.textContent = "Please enter both numbers";
    return;
  }

  const x = Number(first);
  const y = Number(second);
  let answer;

  switch (operation) {
    case "add": answer = x + y; break;
    case "subtract": answer = x - y; break;
    case "multiply": answer = x * y; break;
    case "divide":
      if (y === 0) {
        result.textContent = "Cannot divide by zero";
        return;
      }
      answer = x / y;
      break;
  }

  // toPrecision avoids answers like 0.30000000000000004
  result.textContent = "Result: " + Number(answer.toPrecision(12));
}

// Each button tells calculate() which operation to do
document.querySelectorAll(".keys button").forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});
