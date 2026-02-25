const equationEl = document.getElementById('equation');
const resultEl = document.getElementById('result');
let currentInput = "";

function append(char) {
    if (currentInput === "0" && char !== ".") {
        currentInput = char;
    } else {
        currentInput += char;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = "";
    equationEl.innerText = "Input equation...";
    resultEl.innerText = "0";
}

function updateDisplay() {
    equationEl.innerText = currentInput || "0";
}

function solve() {
    try {
        // Logika AI: Menggunakan MathJS untuk akurasi tinggi
        const calculation = math.evaluate(currentInput);
        
        // Membatasi angka di belakang koma agar tidak kepanjangan
        const formattedResult = Number.isInteger(calculation) 
            ? calculation 
            : parseFloat(calculation.toFixed(8));

        resultEl.innerText = formattedResult;
        currentInput = formattedResult.toString();
    } catch (error) {
        resultEl.innerText = "Error";
        setTimeout(clearDisplay, 1500);
    }
}
