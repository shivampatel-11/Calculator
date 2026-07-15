const display = document.querySelector(".display");
const buttons = document.querySelector(".buttons");

buttons.addEventListener("click", function (event) {

    if (event.target.tagName !== "BUTTON") return;
    if (event.target.textContent === "=") {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = "Error";
    }
}
    else if (event.target.textContent === "C") {
        display.value = "";
    }
    else if (event.target.textContent === "DEL") {
        display.value = display.value.slice(0, -1);
    }
    else {
        display.value += event.target.textContent;
    }

});