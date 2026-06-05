// 1. ቁጥሮች ማሳያ ስክሪኑን ከ HTML ማምጫ ተለዋዋጭ (Variable)
let display = document.getElementById('display');

// 2. FUNCTION - ቁልፎችን ስንነካ ቁጥሩን ስክሪኑ ላይ የመቀጠያ ማሽን
function appendValue(input) {
    // አሁን ስክሪኑ ላይ 0 ብቻ ካለ አጥፍቶ አዲሱን ቁጥር ይተካል፤ አለበለዚያ ይቀጥላል
    if (display.value === "0") {
        display.value = input;
    } else {
        display.value += input;
    }
}

// 3. FUNCTION - የ 'C' ቁልፍ ሲነካ ስክሪኑን ሙሉ በሙሉ ማጽጃ
function clearDisplay() {
    display.value = "0";
}

// 4. FUNCTION - የእኩል ይሆናል (=) ቁልፍ ሲነካ ሂሳቡን ማሰያ ዋና ሎጂክ
function calculateResult() {
    try {
        // eval() የተባለችው የጃቫስክሪፕት አብሮ አደግ ማሽን ስክሪኑ ላይ ያለውን ስሌት በራሷ ታሰላለች
        display.value = eval(display.value);
    } catch (error) {
        // የተሳሳተ አጻጻፍ ካለ (ለምሳሌ 5++2 ካልን) Error ይላል
        display.value = "Error";
    }
}
