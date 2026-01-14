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

let number1;
const numberPressed = function (event) {
    return event.target.textContent;
} 

function setNumber1(event) {
    let buttonValue = numberPressed(event);
    number1 = buttonValue;
    display.textContent += number1;
}

const clearDisplay = function () {
    display.textContent = "";
}

clear.addEventListener("click", clearDisplay);

numberButtons.forEach(button => button.addEventListener("click", setNumber1))

operators.forEach(operator => operator.addEventListener("click", (e)=>{
    display.textContent += e.target.textContent;
}));

equalOperator.addEventListener("click", (e)=>{
    const operators = "+-*/";
    let expression = display.textContent.split("");
    let operator = expression.filter(operator => operators.includes(operator));
    let numbers = expression.filter(num => !operators.includes(num)).map(num => parseInt(num));

    let result = operate(operator, numbers[0], numbers[1]);

    display.textContent = result;
});
