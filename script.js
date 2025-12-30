const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

const emailField = document.querySelector(".email");
const input = document.querySelector("input");
const submitBtn = document.querySelector("button");
const error_img = document.querySelector(".error-icon");
const error_msg = document.querySelector(".error-msg");
const saved = document.querySelector(".saved");
let emailInput = undefined;

submitBtn.addEventListener("click", () => {
    approveEmail(input.value);
});

input.addEventListener("keyup", () => {
    if (input.value === "") {
        input.classList.remove("error");
        error_img.classList.remove("errorDisplay");
        error_msg.classList.remove("errorDisplay");
    }
});

function approveEmail(inputValue) {
    if (emailRegex.test(inputValue)) {
        emailField.style.display = "none";
        saved.style.display = "block";

        reset();
    } else {
        input.classList.add("error");
        error_img.classList.add("errorDisplay");
        error_msg.classList.add("errorDisplay");
    }
}

function reset() {
    setTimeout(() => {
        emailField.style.display = "flex";
        error_img.classList.remove("errorDisplay");
        error_msg.classList.remove("errorDisplay");
        input.classList.remove("error");

        saved.style.display = "none";

        input.value = "";
    }, 5000);
}
