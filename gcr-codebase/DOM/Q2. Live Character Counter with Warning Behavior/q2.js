const message = document.getElementById("message");
const counter = document.getElementById("counter");
const resetBtn = document.getElementById("resetBtn");

message.addEventListener("input", function() {
    const remaining = 100 - message.value.length;

    counter.textContent = remaining + " characters remaining";
    counter.className = "";

    if (remaining <= 20 && remaining > 0) {
        counter.classList.add("warning");
    }

    if (remaining === 0) {
        counter.classList.add("danger");
    }
});

message.addEventListener("beforeinput", function(event) {
    if (
        message.value.length >= 100 &&
        event.inputType.startsWith("insert")
    ) {
        event.preventDefault();
    }
});

resetBtn.addEventListener("click", function() {
    message.value = "";
    counter.textContent = "100 characters remaining";
    counter.className = "";
});