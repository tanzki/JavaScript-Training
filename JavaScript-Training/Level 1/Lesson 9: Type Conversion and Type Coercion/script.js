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

// LESSON 9

// Explicit Type Conversion
console.log("Explicit Type Conversion");

let userAge = "35";
let convertAge = Number(userAge);

console.log("Converted User Age: " + convertAge);
console.log("Type of Converted User Age: " + typeof convertAge);

console.log("");
console.log("==============================================");
console.log("");

// Number() — String to Number
console.log("Number() — String to Number");

let price = "1500";
let convertedPrice = Number(price);

console.log("Converted Price: " + convertedPrice);
console.log("Type of Converted Price: " + typeof convertedPrice);

console.log("");

// Decimal
console.log("DECIMAL");
let productPrice = "170.75";
let convetedProductPrice = Number(productPrice);

console.log("Converted Product Price: " + convetedProductPrice);
console.log("Type of Converted Product Price: " + typeof convetedProductPrice);

console.log("");

// Invalid Number
console.log("Invalid Number");
let userInput = "Hello";
let convertedValue = Number(userInput);

console.log("Converted User Input: " + convertedValue);
console.log("Type of Converted User Input: " + typeof convertedValue);

console.log("");
console.log("==============================================");
console.log("");

// String() — Number to String
console.log("String() — Number to String");

let developerAge = 35;
let convertedAge = String(developerAge);

console.log("Converted Deveper Age: " + convertedAge);
console.log("Type of Converted Developer Age: " + typeof convertedAge);

console.log("");

// Converted Boolean to String
console.log("Converted Boolean to String");
let isLearning = true;
let convertedLearning = String(isLearning);

console.log("Converted Learning: " + convertedLearning);
console.log("Type of Converted Learning: " + typeof convertedLearning);

console.log("");
console.log("==============================================");
console.log("");

// Boolean() — Convert into Boolean
console.log("Boolean() — Convert into Boolean");

console.log("0 Is Boolean: " + Boolean(0));
console.log("100 Is Boolean: " + Boolean(100));
console.log('"" Is Boolean: ' + Boolean(""));
console.log('"JavaScript" Is Boolean: ' + Boolean("JavaScript"));
console.log('"0" Is Boolean: ' + Boolean("0"));

console.log("");
console.log("==============================================");
console.log("");

// parseInt() — Convert into Integer
console.log("parseInt() — Convert into Integer");

let productPrice2 = "150.75";
let convertedPrice2 = parseInt(productPrice2);

console.log("Converted ParseInt Product Price: " + convertedPrice2);
console.log("Type of Converted ParseInt Product Price: " + typeof convertedPrice2);

console.log("");

let UserAge2 = "35 Years old";
let convertedAge2 = parseInt(UserAge2);

console.log("Converted parseInt User Age: " + convertedAge2);
console.log("Type of Converted User Age: " + typeof convertedPrice2);

console.log("");
console.log("==============================================");
console.log("");

// parseFloat() — Convert into Decimal
console.log("parseFloat() — Convert into Decimal");

let productPrice3 = "150.75";
let convertedPrice3 = parseFloat(productPrice2);

console.log("Converted parseFloat Product Price: " + convertedPrice3);
console.log("Type of Converted parseFloat Product Price: " + typeof convertedPrice2);

console.log("");

// with text value
let productPrice4 = "150.75 Pesos";
let convertedPrice4 = parseFloat(productPrice2);

console.log("Converted parseFloat Product Price: " + convertedPrice3);
console.log("Type of Converted parseFloat Product Price: " + typeof convertedPrice2);

console.log("");
console.log("==============================================");
console.log("");

console.log("Type of Coercion");

// Implicit Type Conversion.
console.log("Implicit Type Conversion.");
let num1 = 10;
let num2 = "5";

let result = num1 + num2;
console.log(result);
console.log(typeof result);

console.log("");

let num3 = "10";
let num4 = 5;

let result2 = num3 - num4;
console.log(result2);
console.log(typeof result2);

console.log("");

let num5 = "100";
let num6 = 3;

let result3 = num5 * num6;
console.log(result3);
console.log(typeof result3);

console.log("");
console.log("==============================================");
console.log("");

console.log("EXERCISE 1");

console.log("");

let developerAge2 = "35";
let convertedDeveloperAge2 = Number(developerAge2);
console.log("Developer Age: " + convertedDeveloperAge2);
console.log("Type of Developer Age: " + typeof convertedDeveloperAge2);

console.log("");

let developerSalary2 = "250000.00";
let convertedDeveloperSalary2 = parseFloat(developerSalary2);
console.log("Developer Salary: " + convertedDeveloperSalary2);
console.log("Type of Developer Salary: " + typeof convertedDeveloperSalary2);

console.log("")

let developerExperience2 = "5 years";
let convertedDeveloperExperience2 = parseInt(developerExperience2);
console.log("Developer Experience: " + convertedDeveloperExperience2);
console.log("Type of Developer Experience: " + typeof convertedDeveloperExperience2);

console.log("")

let developerID2 = 12345;
let convertedDeveloperID2 = String(developerID2);
console.log("Developer ID: " + convertedDeveloperID2);
console.log("Type of Developer ID: " + typeof convertedDeveloperID2);

console.log("");
console.log("==============================================");
console.log("");

console.log("EXERCISE 2");

console.log("");

console.log("Boolean(0): " + Boolean(0));
console.log("Boolean(1): " + Boolean(1));
console.log("Boolean(''): " + Boolean(""));
console.log("Boolean('JavaScript'): " + Boolean("JavaScript"));
console.log("Boolean('0'): " + Boolean("0"));
console.log("Boolean(null): " + Boolean(null));
console.log("Boolean(undefined): " + Boolean(undefined));
console.log("Boolean(NaN): " + Boolean(NaN));

console.log("");
console.log("==============================================");
console.log("");

console.log("EXERCISE 3");

console.log("");

let expresion1 = 10;
let number1 = "5";
let expressionResult1 = expresion1 + number1;
console.log('expression 1: ' + expressionResult1);
console.log('typeof expressionResult1:' + typeof expressionResult1);

let expresion2 = 10;
let number2 = "5";
let expressionResult2 = expresion2 - number2;
console.log('expression 2: ' + expressionResult2);
console.log('typeof expressionResult2:' + typeof expressionResult2);

let expresion3 = 10;
let number3 = "5";
let expressionResult3 = expresion3 * number3;
console.log('expression 3: ' + expressionResult3);
console.log('typeof expressionResult3:' + typeof expressionResult3);

let expresion4 = 10;
let number4 = "5";
let expressionResult4 = expresion4 / number4;
console.log('expression 4: ' + expressionResult4);
console.log('typeof expressionResult4:' + typeof expressionResult4);

let expresion5 = "20";
let number5 = 10;
let expressionResult5 = expresion5 + number5;
console.log('expression 5: ' + expressionResult5);
console.log('typeof expressionResult5:' + typeof expressionResult5);

let expresion6 = "20";
let number6 = 10;
let expressionResult6 = expresion6 - number6;
console.log('expression 6: ' + expressionResult6);
console.log('typeof expressionResult6:' + typeof expressionResult6);

console.log("");
console.log("==============================================");
console.log("");

console.log("Final Challenge");

console.log("");


let developerName = "Tanzki";
let developerAge3 = "35";
let dailyRate = "1500";
let workingDays = "22";
let overtimeHours = "10";
let overtimeRate = "200";
let isActive = 1;

// Convert all the string values to numbers
let convertedDeveloperAge3 = Number(developerAge3);
let convertedDailyRate = Number(dailyRate);
let convertedWorkingDays = Number(workingDays);
let convertedOvertimeHours = Number(overtimeHours);
let convertedOvertimeRate = Number(overtimeRate);


