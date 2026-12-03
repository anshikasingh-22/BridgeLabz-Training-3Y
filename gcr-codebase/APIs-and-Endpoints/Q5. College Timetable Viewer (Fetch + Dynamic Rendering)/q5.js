const daySelect = document.getElementById("day");

async function loadTimetable() {
    let day = daySelect.value;

    let response = await fetch(
        `http://localhost:3005/timetable?day=${day}`
    );

    let classes = await response.json();

    let output = document.getElementById("timetable");
    output.innerHTML = "";

    if (classes.length === 0) {
        output.innerHTML = "No classes today.";
        return;
    }

    classes.forEach(item => {
        output.innerHTML += `
            <div>
                <h3>${item.subject}</h3>
                <p>Faculty: ${item.faculty}</p>
                <p>Time: ${item.time}</p>
            </div>
        `;
    });
}

daySelect.addEventListener("change", loadTimetable);

loadTimetable();