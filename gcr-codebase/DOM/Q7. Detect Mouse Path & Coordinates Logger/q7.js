const box = document.getElementById("box");
const coordinates = document.getElementById("coordinates");

box.addEventListener("mousemove", function(event) {
    const rect = box.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    coordinates.textContent =
        "X: " + Math.round(x) + " , Y: " + Math.round(y);
});

box.addEventListener("dblclick", function(event) {
    const rect = box.getBoundingClientRect();

    const dot = document.createElement("div");

    dot.className = "dot";
    dot.style.left = (event.clientX - rect.left - 5) + "px";
    dot.style.top = (event.clientY - rect.top - 5) + "px";

    box.appendChild(dot);
});