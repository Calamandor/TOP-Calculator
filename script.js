function add(num1, num2){
    return num1 + num2;
}

function subtract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    if (num2 === 0){
        return "Why?!";
    }
    return num1 / num2;
}

const operate = function (operator, number1, number2){
    if (operator == "+") {
        return add(number1, number2);
    }
    else if(operator == "-"){
        return subtract(number1, number2);
    }
    else if(operator == "*"){
        return multiply(number1, number2);
    }
    else if(operator == "/"){
        return divide(number1, number2);
    }
}

const display = document.querySelector(".display");
const clear = document.querySelector("#clear");
const numbersContainer = document.querySelector(".numbers");
const numberButtons = numbersContainer.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operators .operator");
const equalOperator = document.querySelector("#equal");
let resultDisplayed = false;
let input_buffer = "";
let previous_value = null;
let given_operator = null;
let waitingForNewInput = false;

const numberPressed = function (event) {
    return event.target.textContent;
}   

function handleDigit(digit){
    if (resultDisplayed){
        input_buffer = digit;
    }
    else if (waitingForNewInput){
        input_buffer = digit;
        waitingForNewInput = false;
    } else {
        input_buffer += digit;
    }

    display.textContent = input_buffer;
}   

function handleOperator(nextOperator) {
    let current_value = parseFloat(input_buffer);
    
    if(isNaN(current_value)) return;
    
    if (previous_value === null || resultDisplayed){
        resultDisplayed = false;
        previous_value = current_value;
    } 
    else if (given_operator !== null) {
        previous_value = operate(given_operator, previous_value, current_value);
        display.textContent = previous_value;
        input_buffer = previous_value.toString();
    }
    
    given_operator = nextOperator;
    waitingForNewInput = true;
}

const clearDisplay = function () {
    input_buffer = "";
    previous_value = null;
    given_operator = null;
    waitingForNewInput = false;
    display.textContent = "";
    resultDisplayed = false;
}

clear.addEventListener("click", clearDisplay);

numberButtons.forEach(button => button.addEventListener("click", (e) => {
    handleDigit(e.target.textContent);
}));

operators.forEach(operator => operator.addEventListener("click", (e)=>{
    handleOperator(e.target.textContent);
}));

equalOperator.addEventListener("click", (e)=>{
    let current_value = parseFloat(input_buffer);

    console.log("Previous value: " + previous_value, 
        "Given operator: " + given_operator,
        "Current value: " + current_value);

    if (given_operator == null || isNaN(current_value)) return;

    let result = operate(given_operator, previous_value, current_value);

    display.textContent = result;

    // reset operator so equals does not re-run accidentally
    given_operator = null;
    waitingForNewInput = true;
    resultDisplayed = true;
});
