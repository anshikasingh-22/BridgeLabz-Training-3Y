const url = "http://localhost:3002/employees";

function loadEmployees() {
    let xhr = new XMLHttpRequest();

    xhr.open("GET", url);

    xhr.onload = function () {
        if (xhr.status === 200) {
            let employees = JSON.parse(xhr.responseText);
            let output = "";

            employees.forEach(emp => {
                output += `
                    <div>
                        ${emp.name} - ${emp.status}
                        <button onclick="toggleStatus(${emp.id}, '${emp.status}')">
                            Change Status
                        </button>
                    </div>
                `;
            });

            document.getElementById("employees").innerHTML = output;
        }
    };

    xhr.send();
}

function toggleStatus(id, status) {
    let newStatus = status === "active" ? "inactive" : "active";

    document.getElementById("message").innerText = "Updating...";

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", `${url}/${id}`);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            document.getElementById("message").innerText = "Status Updated";
            loadEmployees();
        } else {
            document.getElementById("message").innerText = "Update failed";
            loadEmployees();
        }
    };

    xhr.onerror = function () {
        document.getElementById("message").innerText = "Network error";
        loadEmployees();
    };

    xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();