window.addEventListener("scroll", function () {
    localStorage.setItem("vscodePreviewScroll", window.scrollY);
});

// Restore the scroll position after everything loads (including images/CSS)
window.addEventListener("load", function () {
    const savedScroll = localStorage.getItem("vscodePreviewScroll");
    if (savedScroll !== null) {
        window.scrollTo(0, parseInt(savedScroll, 10));
    }
});

// Replace '.your-scroll-container' with the class or #id of your scrolling div.
const container = document.querySelector(".main-container");

if (container) {
    // Save the div's scroll position
    container.addEventListener("scroll", function () {
        localStorage.setItem("divScrollPos", container.scrollTop);
    });

    // Restore the div's scroll position on load
    window.addEventListener("load", function () {
        const savedScroll = localStorage.getItem("divScrollPos");
        if (savedScroll !== null) {
            container.scrollTop = parseInt(savedScroll, 10);
        }
    });
}

// Select all Copy Buttons
const copyButtons = document.querySelectorAll(".copy-btn");
// Add a click event listener to each button
copyButtons.forEach(button => {
    button.addEventListener("click", async function () {
        // Get the text from the previous PRE element
        const code = this.previousElementSibling.textContent;
        try {
            // Copy the code to the clipboard
            await navigator.clipboard.writeText(code);
            // Change the button label
            this.textContent = "Copied!";
            // Restore the original button label after 2 seconds
            setTimeout(() => {
                this.textContent = "Copy";
            }, 1000);
        } catch (error) {
            // Display an error message if copying fails
            this.textContent = "Failed!";
        }
    });
});


// Lesson 8 Numbers at Arithmetic Operators

// Review: JavaScript Number
let age = 35;
let price = 150.50;
let quantity = 5;
let temperature = 36.5;
console.log('Review: JavaScript Number');
console.log(typeof age);

console.log("");
console.log("==========================================");
console.log("");

// Arithmetic Operators
console.log("Arithmetic Operators +, -, *, /, %, **");

let num1 = 10;
let num2 = 3;

let add = num1 + num2;
let sub = num1 - num2;
let mul = num1 * num2;
let div = num1 / num2;
let mod = num1 % num2;
let expo = num1 ** num2;

console.log(`10 + 3 = ${add}`);
console.log(`10 - 3 = ${sub}`);
console.log(`10 * 3 = ${mul}`);
console.log(`10 / 3 = ${div}`);
console.log(`10 % 3 = ${mod}`);
console.log(`10 ** 3 = ${expo}`);

console.log("");
console.log("==========================================");
console.log("");

console.log("Increment and Decrement");
// Increment
let score = 10;
score++;
console.log(`
    let score = 10; 
    score++ 
    ${score}`);

// Decrement
let score2 = 10;
score2--;
console.log(`
    let score2 = 10; 
    score2--
    ${score2}`);

console.log("");
console.log("==========================================");
console.log("");

console.log("Order of Operations");
let result = 10 + 5 * 2;
console.log(`
    result = 10 + 5 * 2;
    ${result}`);
let result2 = (10 + 5) * 2;
console.log(`
    result2 = (10 + 5) * 2;
    ${result2}`)

console.log("");
console.log("==========================================");
console.log("");

console.log("EXERCISE 1");
// Variables for First and Second Number
let firstNumber = 25;
let secondNumber = 4;

// Variables for Arithmetic Operators
let addition = firstNumber + secondNumber;
let subtraction = firstNumber - secondNumber;
let multiplication = firstNumber * secondNumber;
let division = firstNumber / secondNumber;
let modulus = firstNumber % secondNumber;
let exponentation = firstNumber ** secondNumber;

// Display in the Console
console.log(`Addition: ${addition}`);
console.log(`Subtraction: ${subtraction}`);
console.log(`Multiplication: ${multiplication}`);
console.log(`Division: ${division}`);
console.log(`Modulus: ${modulus}`);
console.log(`Exponentation: ${exponentation}`);

console.log("Data Type Of First Number: " + typeof firstNumber);
console.log("Data Type Of Second Number: " + typeof secondNumber);


console.log("");
console.log("==========================================");
console.log("");

console.log("EXERCISE 2");

// Variable for Developer Score with Display in the Console
let developerScore = 100;
console.log(`Initial Score: ${developerScore}`);

// Using Increment Operator and Display Updated Score in the Console
developerScore++;
console.log(`After First Increment: ${developerScore}`);

// Using again Increment Operator and Display New Updated Score in the Console 
developerScore++;
console.log(`After Second Increment: ${developerScore}`);

// Using Decrement Operator and Display New Updated Score in the Console
developerScore--;
console.log(`After Decrement: ${developerScore}`);

// Display Final Score
console.log(`Final Developer Score: ${developerScore}`)


console.log("");
console.log("==========================================");
console.log("");

console.log("EXERCISE 3");

// Variable Expression with display in the Console
// Expresion 1: Multiplication happens before addition (operator precedence)
// 5 * 2 = 10, then 10 + 10 = 20
let expression1 = 10 + 5 * 2;
console.log(`Expression 1: ${expression1}`);

// Expresion 2: Parentheses are evaluated first
// (10 + 5) = 15, then 15 * 2 = 30
let expression2 = (10 + 5) * 2;
console.log(`Expression 2: ${expression2}`);

// Expresion 3: Division happens before subtraction
// 4 / 2 = 2, then 20 - 2 = 18
let expression3 = 20 - 4 / 2;
console.log(`Expression 3: ${expression3}`);

// Expresion 4: Parentheses are evaluated first
// (20 - 4) = 16, then 16 / 2 = 8
let expression4 = (20 - 4) / 2;
console.log(`Expression 4: ${expression4}`);

// Expresion 5: The exponent (**) happens before addition
// 5 ** 2 = 25, then 25 + 10 = 35
let expression5 = 5 ** 2 + 10;
console.log(`Expression 5: ${expression5}`);

// Expresion 6: Parentheses first, then the exponent
// (5 + 2) = 7, then 7 ** 2 = 49
let expression6 = (5 + 2) ** 2;
console.log(`Expression 6: ${expression6}`);

console.log("");
console.log("==========================================");
console.log("");

console.log("CHALLENGE");

// Variables for all the values in the tabl
let developerName = "Tanzki";
let dailyRate = 1500;
let workingDays = 22;
let hoursPerDay = 8;
let overtimeHours = 10;
let overtimeRate = 200;

// Computation using arithmethic operators
let weeklySalary = dailyRate * 5;
let monthlySalary = dailyRate * workingDays;
let overtimePay = overtimeHours * overtimeRate;
let totalMonthlyIncome = monthlySalary + overtimePay;
let hourlyRate = dailyRate / hoursPerDay;

// Salary summary using a template literal (multiline string)
let salarySummary = `Developer Name: ${developerName}\
Daily Rate: ${dailyRate}\
Working Days: ${workingDays}\
Hours Per Day: ${hoursPerDay}\
Overtime Hours: ${overtimeHours}\
Overtime Rate: ${overtimeRate}\

Weekly Salary: ${weeklySalary}\
Monthly Salary: ${monthlySalary}\
Overtime Pay: ${overtimePay}\
Total Monthly Income: ${totalMonthlyIncome}\
Hourly Rate: ${hourlyRate}\
`;

// Output the Salary information when clicked calculate button
const calculateBtn = document.getElementById("calculateBtn");
const output = document.getElementById("output");

calculateBtn.addEventListener("click", function () {

    // Display the result on the HTML Page
    output.textContent = salarySummary;

    // Display the computation details in the Console
    console.log("Computation Details");
    console.log(`Weekly Salary = ${dailyRate} * 5 = ${weeklySalary}`);
    console.log(`Monthly Salary = ${dailyRate} * ${workingDays} = ${monthlySalary}`);
    console.log(`Overtime Pay = ${overtimeHours} * ${overtimeRate} = ${overtimePay}`);
    console.log(`Total Monthly Income = ${monthlySalary} + ${overtimePay} = ${totalMonthlyIncome}`);
    console.log(`Hourly Rate = ${dailyRate} / ${hoursPerDay} = ${hourlyRate}`);
})

