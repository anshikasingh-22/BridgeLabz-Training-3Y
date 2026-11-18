const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const preview = document.getElementById("preview");

gallery.addEventListener("click", function(event) {
    if (event.target.tagName === "IMG") {
        preview.src = event.target.src;
        modal.style.display = "flex";
    }
});

modal.addEventListener("click", function() {
    modal.style.display = "none";
    preview.src = "";
});

preview.addEventListener("click", function(event) {
    event.stopPropagation();
});