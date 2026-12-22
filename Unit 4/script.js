const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");

function readNumbers() {
  const a = parseFloat(num1Input.value);
  const b = parseFloat(num2Input.value);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return { a, b };
}

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

function showResult(text, isError = false) {
  resultEl.textContent = text;
  resultEl.classList.toggle("error", isError);
  resultEl.classList.remove("pop");
  void resultEl.offsetWidth; // restart brief pop animation
  resultEl.classList.add("pop");
}

function handleOperation(calcFn) {
  const values = readNumbers();
  if (!values) {
    showResult("Enter both numbers", true);
    return;
  }
  const output = calcFn(values.a, values.b);
  if (output === null) {
    showResult("Cannot divide by zero", true);
    return;
  }
  showResult(Number.isInteger(output) ? output : Number(output.toFixed(4)));
}

document.getElementById("addBtn").addEventListener("click", () => handleOperation(add));
document.getElementById("subBtn").addEventListener("click", () => handleOperation(subtract));
document.getElementById("mulBtn").addEventListener("click", () => handleOperation(multiply));
document.getElementById("divBtn").addEventListener("click", () => handleOperation(divide));