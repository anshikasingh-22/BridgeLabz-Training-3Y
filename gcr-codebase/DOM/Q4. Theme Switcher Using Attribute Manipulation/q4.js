const buttons = document.querySelectorAll("button");
const body = document.body;

buttons.forEach(button => {
    button.addEventListener("click", function() {
        const theme = button.getAttribute("data-theme");

        body.classList.remove("light", "dark", "blue");
        body.classList.add(theme);

        body.setAttribute("data-theme", theme);
    });
});