const search = document.getElementById("search");
const rows = document.querySelectorAll("#studentList tr");
const message = document.getElementById("message");

search.addEventListener("input", function() {
    const searchValue = search.value.toLowerCase();
    let found = 0;

    rows.forEach(row => {
        const rowText = row.textContent.toLowerCase();

        if (rowText.includes(searchValue)) {
            row.style.display = "";
            found++;
        } else {
            row.style.display = "none";
        }
    });

    message.textContent = found === 0 ? "No results found" : "";
});