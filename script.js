// make a function that calculates are three variables
// function will first check is operator has been called
// if not all numbers pressed with append to num1
//  if operator has been called, all numbers pressed will append to num2
// make other function that takes those three variables and gives an output

// when I press operator second time
// operate function is called
// the result of operate function becomes the new value of num1
// num2 becomes falsy
console.log('javascript works')
let num1 = '';
let num2 = '';
let operator = '';
// initialize the three variables globally so they can be reached by all functions

const numbers = document.querySelectorAll('.number')
const operators = document.querySelectorAll('.operator')
const equals = document.getElementById('equals')
const clear = document.getElementById('clear')

function getNums() {
    numbers.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!operator) {
            num1 += btn.textContent
            console.log(`num1: ${num1}`)
        } else {
            num2 += btn.textContent
            console.log(`num2: ${num2}`)
        }
    })
    })
}

function getOperator() {
    operators.forEach(btn => {
    btn.addEventListener('click', () => {
        if (num1) {
            if (!operator) {
                operator += btn.textContent
                console.log(operator)            
            } else if (num1 && num2) {
                operate()
                operator = ''
                operator += btn.textContent
                console.log(operator)
            } else if (num1) {
                operator = ''
                operator += btn.textContent
                console.log(operator)
            }
        }
    })
    })    
}

equals.addEventListener('click', operate)
clear.addEventListener('click', () => {
    num1 = '';
    num2 = '';
    operator = '';
})


function operate() {
    let result;
    if (operator === '+') {
        result = +num1 + +num2
        num1 = result
        num2 = ""
        console.log(`answer: ${num1}`)
    } else if (operator === '-') {
        result = +num1 - +num2
        num1 = result
        num2 = ""
        console.log(`answer: ${num1}`)
    } else if (operator === 'x') {
        result = +num1 * +num2
        num1 = result
        num2 = ""
        console.log(`answer: ${num1}`)
    } else if (operator === '÷') {
        if (+num2 === 0) {
            console.log('Naughty Naughty! Start Over')
            num1 = '';
            num2 = '';
            operator = '';
        } else {
            result = +num1 / +num2
            num1 = result
            num2 = ""
        console.log(`answer: ${num1}`)
        }
        
    }
}

getNums()
getOperator()