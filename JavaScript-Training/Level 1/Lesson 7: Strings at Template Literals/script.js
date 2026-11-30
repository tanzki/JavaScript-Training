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


// Exercise 1
console.log("Exercise 1");
// 1. Variables
let developerName = "Tanzki";
let developerAge = 35;
let developerCountry = "Philippines";
let dreamCareer = "Full Stack Developer";

// 2 & 3. Concatenation using + to build a complete sentence
let developerSentence =
  "My name is " + developerName + "\n" +
  "I am " + developerAge + " years old\n" +
  "I live in " + developerCountry + "\n" +
  "My dream career is " + dreamCareer;

// 4 Display in the console
console.log(developerSentence);


console.log("");

// 5. Display Multiline in the Console
let multilineOutput =
  "Developer Profile\n" +
  "=====================\n" +
  "Name: " + developerName + "\n" +
  "Age: " + developerAge + "\n" +
  "Country: " + developerCountry + "\n" +
  "Dream Career: " + dreamCareer + "\n";

console.log(multilineOutput);

console.log("");
console.log("==========================================");
console.log("");

console.log("Exercise 2");

// Variables
let developerName2 = "Tanzki";
let developerAge2 = 35;
let developerCountry2 = "Philippines";
let dreamCareer2 = "Full Stack Developer";

// Multi String using backticks and expression inside Template Literal
let profile = `
Developer Profile

Name: ${developerName2}
Age: ${developerAge2}
Country: ${developerCountry2}
Dream Career: ${dreamCareer2}

Next year. I will be ${developerAge + 1} years old`;

// Display in the Console
console.log(profile);

console.log("");
console.log("==========================================");
console.log("");

console.log("Exercise 3");

// Variables
let developerName3 = "Tanzki";
let programmingLanguage = "JavaScript";

// String Methods
// Using UPPER CASE
let nameUpperCase = developerName3.toUpperCase();
let languageUpperCase = programmingLanguage.toUpperCase();

// Using lower case
let nameLowerCase = developerName3.toLowerCase();
let languageLowerCase = programmingLanguage.toLowerCase();

// Using Length
let nameLength = developerName3.length;
let languageLength = programmingLanguage.length;

// Using Trim
let nameTrimmed = developerName3.trim();
let languageTrimmed = programmingLanguage.trim();

// Using Includes
let nameContains = developerName3.includes('z');
let languageContains = programmingLanguage.includes('z');

// Display String Method in the Console
console.log(`
  Upper Case of Developer Name: ${nameUpperCase}
  Upper Case of Programming Language: ${languageUpperCase}

  Lower Case of Developer Name: ${nameLowerCase}
  Lower Case of Programming Language: ${languageLowerCase}

  Length of Developer Name: ${nameLength}
  Length of Programming Language: ${languageLength}

  // .slice(start, end) extracts part of a string
  Part of Programming Language (Slice (0, 4)): ${programmingLanguage.slice(0, 4)}
  // start is included, end is NOT included
  Part of Programming Language Slice (4): ${programmingLanguage.slice(4)}

  Trim of Developer Name: ${nameTrimmed}
  Trim of Programming Language: ${languageTrimmed}

  Includes with 'z' Developer Name: ${nameContains}
  Includes with 'z' Programming Language: ${languageContains}
`)


console.log("Slice (0, 4):", programmingLanguage.slice(0, 4)); // Java
console.log("Slice (4):", programmingLanguage.slice(4)); // Script


console.log("");
console.log("==========================================");
console.log("");

console.log("Challenge Coding");

// Developer Profile Variables.
let developerName4 = "Tanzki";
let developerAge4 = 35;
let developerCountry4 = "Philippines";
let dreamCareer4 = "Full Stack Developer";
let programmingLanguage4 = "JavaScript";

// Concatination using + operator
let concatProfile =
  "Developer Profile\n" +
  "Name: " + developerName4.trim() + "\n" +
  "Age: " + developerAge4 + "\n" +
  "Country: " + developerCountry4 + "\n" +
  "Dream Career: " + dreamCareer4 + "\n" +
  "Programming Language: " + programmingLanguage4;

// Multi Line using template literals (``)
let templateProfile = `
Developer Profile

Name: ${developerName4.trim()}
Age: ${developerAge4}
Country: ${developerCountry4}
Dream Career: ${dreamCareer4}
Programming Language: ${programmingLanguage4}

Turning ${developerAge4 + 1} next year
`;

// String Methods
let nameLength2 = developerName4.length;
let upperName2 = developerName4.trim().toUpperCase();
let lowerName2 = developerName4.trim().toLowerCase();
let trimmedName2 = developerName4.trim();
let hasScript2 = programmingLanguage4.includes("Script");
let firstFour2 = programmingLanguage4.slice(0, 4);

// Button with addEventListener()
const formatBtn = document.getElementById("formatBtn");
const output = document.getElementById("output");

// Diplay result on HTML
formatBtn.addEventListener("click", function () {
  output.innerHTML = `
    <p><strong>Original Name:</strong> "${developerName4}"</p>
    <p><strong>Uppercase Name:</strong> ${upperName2}</p>
    <p><strong>Lowercase Name:</strong> ${lowerName2}</p>
    <p><strong>Name Length:</strong> ${nameLength2}</p>
    <p><strong>Trimmed Name:</strong> "${trimmedName2}"</p>
    <p><b>Programming Language:</b> "${programmingLanguage4}"</p>
    <p><strong>Career Information:</strong> ${trimmedName2}, ${developerAge4 + 1} years old from ${developerCountry4}, dreams of becoming a ${dreamCareer4}.</p>
    <hr />
    <p><strong>Formatted Profile:</strong></p>
    <p>${templateProfile}</p>
      `;

  // Display the String method results in the Console
  console.log("Concatenated profile:\n" + concatProfile);
  console.log("Template literal profile:\n" + templateProfile);
  console.log("Length of original name:", nameLength2);
  console.log("toUpperCase():", upperName2);
  console.log("toLowerCase():", lowerName2);
  console.log("trim():", trimmedName2);
  console.log("includes('Script'):", hasScript2);
  console.log("slice(0, 4):", firstFour2);
});