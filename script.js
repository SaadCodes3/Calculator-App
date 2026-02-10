// Calculate Program
const display = document.getElementById("display");

function appendToDisplay(input) {
  if (display.classList.contains("error")) {
    display.value = "";
    display.classList.remove("error");
  }

  display.value += input;
}
function clearDisplay(){
    display.value = "";
}

function calculate() {
  try {
    if (display.value === "") {
      throw "EMPTY";
    }

    if (display.value.includes("//")) {
      throw "INVALID_OPERATOR";
    }
    let result = eval(display.value);
    if (!isFinite(result)) {
      throw "DIV_ZERO";
    }

    display.value = result;
    display.classList.remove("error");

  } catch (error) {
    display.classList.add("error");

    if (error === "EMPTY") {
      display.value = "Empty! 🙂‍↔️";
    } else if (error === "INVALID_OPERATOR") {
      display.value = "Invalid Operator 🤬";
    }else if (error === "DIV_ZERO") {
      display.value = "No Please 😢";
    } else {
      display.value = "Math Error 🤓";
    }
  }
}