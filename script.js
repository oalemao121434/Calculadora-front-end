const currentOperation = document.getElementById("current-operation");
const previousOperation = document.getElementById("previous-operation");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");

const clearButton = document.querySelector("[data-action='clear']");
const deleteButton = document.querySelector("[data-action='delete']");
const calculateButton = document.querySelector("[data-action='calculate']");


let currentValue = "";
let previousValue = "";
let operation = null;


// Adiciona números
numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;

        addNumber(number);

        updateDisplay();

    });

});


// Seleciona uma operação
operationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedOperation = button.dataset.operation;

        selectOperation(selectedOperation);

        updateDisplay();

    });

});


// Botão limpar
clearButton.addEventListener("click", () => {

    clearCalculator();

    updateDisplay();

});


// Botão apagar
deleteButton.addEventListener("click", () => {

    deleteNumber();

    updateDisplay();

});


// Botão =
calculateButton.addEventListener("click", () => {

    calculate();

    updateDisplay();

});


// Adiciona número ao visor
function addNumber(number) {

    if (number === "." && currentValue.includes(".")) {
        return;
    }

    currentValue += number;

}


// Seleciona operação
function selectOperation(selectedOperation) {

    if (currentValue === "" && previousValue === "") {
        return;
    }

    if (previousValue !== "" && currentValue !== "") {
        calculate();
    }

    operation = selectedOperation;

    previousValue = currentValue;

    currentValue = "";

}


// Realiza o cálculo
function calculate() {

    if (previousValue === "" || currentValue === "" || operation === null) {
        return;
    }

    const previous = Number(previousValue);
    const current = Number(currentValue);

    let result;

    switch (operation) {

        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "*":
            result = previous * current;
            break;

        case "/":

            if (current === 0) {

                currentValue = "Erro";
                previousValue = "";
                operation = null;

                return;
            }

            result = previous / current;
            break;

    }

    currentValue = String(result);

    previousValue = "";

    operation = null;

}


// Limpa tudo
function clearCalculator() {

    currentValue = "";
    previousValue = "";
    operation = null;

}


// Apaga o último número
function deleteNumber() {

    currentValue = currentValue.slice(0, -1);

}


// Atualiza o visor
function updateDisplay() {

    currentOperation.textContent = currentValue || "0";

    if (operation !== null && previousValue !== "") {

        previousOperation.textContent =
            `${previousValue} ${operation}`;

    } else {

        previousOperation.textContent = "";

    }

}


// Teclado
document.addEventListener("keydown", event => {

    const key = event.key;

    if (!isNaN(key) || key === ".") {

        addNumber(key);
        updateDisplay();

    }

    if (["+", "-", "*", "/"].includes(key)) {

        selectOperation(key);
        updateDisplay();

    }

    if (key === "Enter" || key === "=") {

        calculate();
        updateDisplay();

    }

    if (key === "Backspace") {

        deleteNumber();
        updateDisplay();

    }

    if (key === "Escape") {

        clearCalculator();
        updateDisplay();

    }

});