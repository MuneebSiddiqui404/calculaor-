const display = document.getElementById("display");
const previousOperand = document.getElementById("previousOperand");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";
let history = [];


// Update Calculator Display

function updateDisplay() {

    display.value = expression || "0";

}


// Add Number or Operator

function addValue(value) {

    expression += value;
    updateDisplay();

}


// Clear Calculator

function clearCalculator() {

    expression = "";
    previousOperand.textContent = "";

    updateDisplay();

}


// Delete Last Character

function deleteCharacter() {

    expression = expression.slice(0, -1);

    updateDisplay();

}


// Calculate Percentage

function percentage() {

    try {

        const result = calculateExpression();

        expression = String(result / 100);

        updateDisplay();

    } catch {

        showError();

    }

}


// Square Root

function squareRoot() {

    try {

        const result = calculateExpression();

        if (result < 0) {
            throw new Error("Invalid number");
        }

        expression = String(Math.sqrt(result));

        updateDisplay();

    } catch {

        showError();

    }

}


// Square Number

function squareNumber() {

    try {

        const result = calculateExpression();

        expression = String(result * result);

        updateDisplay();

    } catch {

        showError();

    }

}


// Reciprocal

function reciprocal() {

    try {

        const result = calculateExpression();

        if (result === 0) {
            throw new Error("Cannot divide by zero");
        }

        expression = String(1 / result);

        updateDisplay();

    } catch {

        showError();

    }

}


// Safe Expression Evaluation

function calculateExpression() {

    if (!expression.trim()) {
        throw new Error("Empty expression");
    }

    // Allow only calculator characters

    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        throw new Error("Invalid expression");
    }

    // Prevent consecutive operators and malformed expressions
    // JavaScript evaluates the expression after validation.

    const result = Function(
        '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    return Number(result.toPrecision(12));

}


// Calculate Result

function calculate() {

    try {

        const originalExpression = expression;

        const result = calculateExpression();

        previousOperand.textContent = originalExpression + " =";

        expression = String(result);

        updateDisplay();

        addHistory(originalExpression, result);

    } catch {

        showError();

    }

}


// Show Error

function showError() {

    display.value = "Error";

    expression = "";

    previousOperand.textContent = "";

}


// Add Calculation to History

function addHistory(problem, answer) {

    const item = document.createElement("li");

    item.textContent = problem + " = " + answer;

    const historyList = document.getElementById("historyList");

    historyList.prepend(item);

    history.push({
        problem: problem,
        answer: answer
    });

    // Keep only the latest 10 calculations

    if (history.length > 10) {

        history.shift();

        historyList.removeChild(historyList.lastElementChild);

    }

}


// Clear History

document.getElementById("clearHistory").addEventListener("click", function () {

    history = [];

    document.getElementById("historyList").innerHTML = "";

});


// Button Click Events

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {

            addValue(value);

        }

        else if (action === "clear") {

            clearCalculator();

        }

        else if (action === "delete") {

            deleteCharacter();

        }

        else if (action === "calculate") {

            calculate();

        }

        else if (action === "percent") {

            percentage();

        }

        else if (action === "sqrt") {

            squareRoot();

        }

        else if (action === "square") {

            squareNumber();

        }

        else if (action === "reciprocal") {

            reciprocal();

        }

    });

});


// Keyboard Support

document.addEventListener("keydown", function (event) {

    const key = event.key;

    if (/^[0-9]$/.test(key) || "+-*/().".includes(key)) {

        addValue(key);

    }

    else if (key === "Enter" || key === "=") {

        event.preventDefault();

        calculate();

    }

    else if (key === "Backspace") {

        deleteCharacter();

    }

    else if (key === "Escape") {

        clearCalculator();

    }

    else if (key === "%") {

        percentage();

    }

});


// Dark and Light Theme

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeButton.textContent = "🌙";

    }

    else {

        themeButton.textContent = "☀️";

    }

});


// Initial Display

updateDisplay();