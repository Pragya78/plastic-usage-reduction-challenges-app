// Generate 30 days dynamically
const calendar = document.getElementById("calendar");
const progressText = document.getElementById("progressText");

let completedDays = JSON.parse(localStorage.getItem("completedDays")) || [];

function buildCalendar() {
    calendar.innerHTML = "";
    for (let day = 1; day <= 30; day++) {
        const dayBox = document.createElement("div");
        dayBox.classList.add("day");
        dayBox.textContent = `Day ${day}`;

        if (completedDays.includes(day)) {
            dayBox.classList.add("completed");
        }

        dayBox.addEventListener("click", () => toggleDay(day));
        calendar.appendChild(dayBox);
    }

    updateProgress();
}

function toggleDay(day) {
    if (completedDays.includes(day)) {
        completedDays = completedDays.filter(d => d !== day);
    } else {
        completedDays.push(day);
    }

    localStorage.setItem("completedDays", JSON.stringify(completedDays));
    buildCalendar();
}

function updateProgress() {
    progressText.textContent = `${completedDays.length}/30 days completed`;
}

// Plastic usage log
function saveLog() {
    const count = document.getElementById("plasticCount").value;
    const message = document.getElementById("logMessage");

    localStorage.setItem("plasticUsageToday", count);
    message.textContent = `Saved! You logged ${count} plastic items today.`;
    message.style.color = "#2d6a4f";
}

buildCalendar();
