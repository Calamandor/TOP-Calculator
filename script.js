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
let input_buffer = 0.0;
let previous_value = 0.0;
let current_value = 0.0;
let given_operator = "";

const numberPressed = function (event) {
    return event.target.textContent;
} 

const clearDisplay = function () {
    display.textContent = "";
    resultDisplayed = false;
}

clear.addEventListener("click", clearDisplay);

numberButtons.forEach(button => button.addEventListener("click", (e) => {
    display.textContent += numberPressed(e);
    input_buffer = parseFloat(display.textContent);
    console.log(input_buffer);

    if (previous_value !== 0.0){
        current_value = input_buffer;
        console.log("Current value " + current_value)
    }
}));

operators.forEach(operator => operator.addEventListener("click", (e)=>{
    given_operator = e.target.textContent;
    console.log("Entered operator " + given_operator)
}));

operators.forEach(operator => operator.addEventListener("mouseup", (e)=>{
    console.log("Mouse up!")
    previous_value = input_buffer;
    input_buffer = 0.0;
    clearDisplay();
}))

equalOperator.addEventListener("click", (e)=>{
    console.log("Previous value: " + previous_value, 
        "Given operator: " + given_operator,
        "Current value: " + current_value);

    let result = operate(given_operator, previous_value, current_value);

    display.textContent = result;
    resultDisplayed = true;
});
