const dropdown = document.getElementById("dropdown");
const toggleBtn = document.getElementById("toggleBtn");
const options = document.getElementById("options");

toggleBtn.addEventListener("click", function() {
    options.style.display =
        options.style.display === "block" ? "none" : "block";
});

options.addEventListener("click", function(event) {
    if (event.target.tagName === "DIV") {
        toggleBtn.textContent = event.target.textContent;
        options.style.display = "none";
    }
});

document.addEventListener("click", function(event) {
    if (!dropdown.contains(event.target)) {
        options.style.display = "none";
    }
}, true);