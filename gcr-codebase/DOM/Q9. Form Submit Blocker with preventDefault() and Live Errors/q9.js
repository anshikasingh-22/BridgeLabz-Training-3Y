const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const success = document.getElementById("success");

function validateName() {
    nameError.textContent =
        nameInput.value.trim() === "" ? "Name is required" : "";

    return nameError.textContent === "";
}

function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent =
        emailPattern.test(emailInput.value.trim())
            ? ""
            : "Enter a valid email";

    return emailError.textContent === "";
}

function validatePassword() {
    passwordError.textContent =
        passwordInput.value.length >= 6
            ? ""
            : "Password must be at least 6 characters";

    return passwordError.textContent === "";
}

nameInput.addEventListener("input", function() {
    validateName();
    success.textContent = "";
});

emailInput.addEventListener("input", function() {
    validateEmail();
    success.textContent = "";
});

passwordInput.addEventListener("input", function() {
    validatePassword();
    success.textContent = "";
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const validName = validateName();
    const validEmail = validateEmail();
    const validPassword = validatePassword();

    if (validName && validEmail && validPassword) {
        success.textContent = "Form Submitted Successfully";
        form.reset();
    } else {
        success.textContent = "";
    }
});