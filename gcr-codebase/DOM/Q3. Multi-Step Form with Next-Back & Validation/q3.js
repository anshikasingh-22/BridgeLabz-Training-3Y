const steps = document.querySelectorAll(".step");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const error = document.getElementById("error");
const summary = document.getElementById("summary");

const inputs = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("password")
];

let currentStep = 0;

function showStep() {
    steps.forEach((step, index) => {
        step.classList.toggle("active", index === currentStep);
    });

    backBtn.style.display = currentStep === 0 ? "none" : "inline";
    nextBtn.textContent = currentStep === 2 ? "Submit" : "Next";
}

nextBtn.addEventListener("click", function() {
    const value = inputs[currentStep].value.trim();

    if (value === "") {
        error.textContent = "This field is required";
        return;
    }

    if (currentStep === 1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error.textContent = "Enter a valid email";
        return;
    }

    if (currentStep === 2 && value.length < 6) {
        error.textContent = "Password must be at least 6 characters";
        return;
    }

    error.textContent = "";

    if (currentStep < 2) {
        currentStep++;
        showStep();
    } else {
        summary.textContent =
            "Registration Successful! Name: " + inputs[0].value +
            ", Email: " + inputs[1].value;

        steps.forEach(step => step.style.display = "none");
        nextBtn.style.display = "none";
        backBtn.style.display = "none";
    }
});

backBtn.addEventListener("click", function() {
    if (currentStep > 0) {
        currentStep--;
        error.textContent = "";
        showStep();
    }
});

showStep();