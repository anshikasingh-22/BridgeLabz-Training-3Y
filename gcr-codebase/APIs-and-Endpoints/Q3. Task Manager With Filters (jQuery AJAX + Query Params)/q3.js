$(document).ready(function () {

    function loadTasks() {
        let filter = $("#filter").val();
        let params = {};

        if (filter === "completed") {
            params.completed = true;
        } else if (filter !== "") {
            params.priority = filter;
        }

        $.ajax({
            url: "http://localhost:3003/tasks",
            method: "GET",
            data: params,

            success: function (tasks) {
                $("#tasks").empty();

                tasks.forEach(task => {
                    $("#tasks").append(`
                        <li>
                            <input type="checkbox"
                                ${task.completed ? "checked" : ""}
                                onchange="updateTask(${task.id}, this.checked)">
                            ${task.title} - ${task.priority}
                        </li>
                    `);
                });
            }
        });
    }

    $("#filter").change(loadTasks);

    window.updateTask = function (id, completed) {
        $.ajax({
            url: `http://localhost:3003/tasks/${id}`,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: completed }),
            success: loadTasks
        });
    };

    loadTasks();
});