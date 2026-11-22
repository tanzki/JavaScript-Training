
function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const toHex = x => Math.round(x * 255).toString(16).padStart(2, "0");
    return "#" + toHex(f(0)) + toHex(f(8)) + toHex(f(4));
}

function randomColor() {
    const hue = Math.floor(Math.random() * 360);
    return hslToHex(hue, 70, 50).toUpperCase();
}

const codeEl = document.getElementById("color-code");

document.getElementById("color-btn").addEventListener("click", () => {
    const color = randomColor();
    document.body.style.background = color;
    codeEl.textContent = color;
});

// Select all Copy Buttons
const copyButtons = document.querySelectorAll("#copy-btn");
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
            }, 2000);
        } catch (error) {
            // Display an error message if copying fails
            this.textContent = "Failed!";
        }
    });
});

