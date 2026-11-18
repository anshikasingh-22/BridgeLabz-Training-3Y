const productInput = document.getElementById("productInput");
const productList = document.getElementById("productList");
const addBtn = document.getElementById("addBtn");

function addProduct() {
    const productName = productInput.value.trim();

    if (productName === "") return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    const editBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    span.textContent = productName;
    editBtn.textContent = "Edit";
    deleteBtn.textContent = "Delete";

    editBtn.dataset.action = "edit";
    deleteBtn.dataset.action = "delete";

    li.append(span, editBtn, deleteBtn);
    productList.appendChild(li);

    productInput.value = "";
}

addBtn.addEventListener("click", addProduct);

productList.addEventListener("click", function(event) {
    const li = event.target.closest("li");

    if (!li) return;

    if (event.target.dataset.action === "delete") {
        li.remove();
    }

    if (event.target.dataset.action === "edit") {
        if (li.querySelector("input")) return;

        const span = li.querySelector("span");
        const input = document.createElement("input");
        const oldValue = span.textContent;

        input.value = oldValue;
        span.replaceWith(input);
        input.focus();

        function saveEdit() {
            if (!input.isConnected) return;

            const updatedSpan = document.createElement("span");
            updatedSpan.textContent = input.value.trim() || oldValue;
            input.replaceWith(updatedSpan);
        }

        input.addEventListener("blur", saveEdit);

        input.addEventListener("keydown", function(e) {
            if (e.key === "Enter") input.blur();
        });
    }
});

document.addEventListener("click", function(event) {
    if (!productList.contains(event.target)) {
        const editingInput = productList.querySelector("input");
        if (editingInput) editingInput.blur();
    }
});