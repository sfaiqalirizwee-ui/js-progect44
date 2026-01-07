var inputData = document.getElementById("input");

/* ================= KEYBOARD SUPPORT ================= */
document.addEventListener("keydown", function (e) {
  e.preventDefault();

  if (e.key === "Enter") {
    Equal();
  }
  else if (e.key >= "0" && e.key <= "9") {
    setNum(e.key);
  }
  else if (["+", "-", "*", "/"].includes(e.key)) {
    setNum(e.key);
  }
  else if (e.key === "Backspace") {
    BackSpace();
  }
  else if (e.key === ".") {
    setNum(".");
  }
});

/* ================= MAIN FUNCTIONS ================= */

function setNum(numb) {
  let lastValue = inputData.value.slice(-1);
  let operators = ["+", "-", "*", "/"];

  if (operators.includes(lastValue) && operators.includes(numb)) {
    Toastify({
      text: "Invalid operator!",
      gravity: "bottom",
      position: "center",
      style: { background: "red" },
    }).showToast();
    return;
  }

  inputData.value += numb;
}

function Equal() {
  try {
    inputData.value = eval(inputData.value);
  } catch {
    Toastify({
      text: "Invalid Expression",
      gravity: "bottom",
      position: "center",
      style: { background: "red" },
    }).showToast();
  }
}

function BackSpace() {
  inputData.value = inputData.value.slice(0, -1);
}

function clearAllData() {
  inputData.value = "";
}

/* ================= MATH OPERATIONS ================= */

function Sqaure() {
  inputData.value = Math.pow(Number(inputData.value), 2);
}

function Cube() {
  inputData.value = Math.pow(Number(inputData.value), 3);
}

function Sqrt() {
  inputData.value = Math.sqrt(Number(inputData.value));
}

/* ================= SIGN TOGGLE ================= */

function newSet() {
  if (!inputData.value) return;

  if (inputData.value.startsWith("-")) {
    inputData.value = inputData.value.slice(1);
  } else {
    inputData.value = "-" + inputData.value;
  }
}

/* ================= PERCENTAGE ================= */

function PercentageSol() {
  let value = Number(inputData.value);
  if (isNaN(value)) return;

  inputData.value = value / 100;
}
