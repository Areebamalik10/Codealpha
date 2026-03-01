let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

// Button Click Function
buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } 
        else if (value === "⌫") {
            deleteLast();
        } 
        else if (value === "=") {
            calculate();
        } 
        else {
            appendValue(value);
        }
    });
});

// Append Value
function appendValue(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

// Clear Display
function clearDisplay() {
    display.innerText = "0";
}

// Delete Last Character
function deleteLast() {
    display.innerText = display.innerText.slice(0, -1);
    if (display.innerText === "") {
        display.innerText = "0";
    }
}

// Calculate Result
function calculate() {
    try {
        let expression = display.innerText
            .replace(/÷/g, "/")
            .replace(/×/g, "*")
            .replace(/−/g, "-");

        display.innerText = eval(expression);
    } catch {
        display.innerText = "Error";
    }
}

// 🎹 Keyboard Support
document.addEventListener("keydown", function(event) {
    if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
        appendValue(event.key);
    } 
    else if (event.key === "Enter") {
        calculate();
    } 
    else if (event.key === "Backspace") {
        deleteLast();
    } 
    else if (event.key === "Escape") {
        clearDisplay();
    }
});