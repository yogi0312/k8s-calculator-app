let display = document.getElementById("display");


function appendValue(value) {

    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}


function clearDisplay() {

    display.innerText = "0";
}


function deleteLast() {

    if (display.innerText.length === 1) {
        display.innerText = "0";
    } else {
        display.innerText =
            display.innerText.slice(0, -1);
    }
}


function percentage() {

    try {

        let value =
            parseFloat(display.innerText);

        display.innerText =
            value / 100;

    } catch {

        display.innerText = "Error";
    }
}


function calculate() {

    try {

        let expression =
            display.innerText;

        let result =
            Function(
                '"use strict"; return (' +
                expression +
                ')'
            )();

        display.innerText = result;

    } catch {

        display.innerText = "Error";
    }
}
