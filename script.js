// make a function that calculates are three variables
// function will first check is operator has been called
// if not all numbers pressed with append to num1
//  if operator has been called, all numbers pressed will append to num2
// make other function that takes those three variables and gives an output


let num1 = '';
let num2 = '';
let operator = '';
// initialize the three variables globally so they can be reached by all functions

const numbers = document.querySelectorAll('.number')
const operators = document.querySelectorAll('.operator')


function getNums() {
    numbers.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!operator) {
            num1 += btn.textContent
            console.log(num1)
        } else {
            num2 += btn.textContent
            console.log(num2)
        }
    })
    })
//  if (!operator) {
//     numbers.forEach(btn => {
//     btn.addEventListener('click', () => {
//         num1 += btn.textContent
//         console.log(num1)
//     })
//     })
//  } else {
//     numbers.forEach(btn => {
//     btn.addEventListener('click', () => {
//         num2 += btn.textContent
//         console.log(num2)
//     })
//     });
//  }
}

function getOperator() {
    operators.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!operator) {
        operator += btn.textContent
        console.log(operator)            
        }

    })
    })
    // if(!operator) {
    //    operators.forEach(btn => {
    //     btn.addEventListener('click', () => {
    //         operator += btn.textContent
    //         console.log(operator)
    //     })
    // }) 
    // }
    
}


function operate() {
    if (operator === sum) {
        return num1 + num2;
    } else if (operator === subtract) {
        return num1 - num2;
    } else if (operator === multiply) {
        return num1 * num2;
    } else if (operator === divide) {
        return num1 / num2;
    }
}

getNums()
getOperator()