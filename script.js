let startTime = 0;
let elapsedTime = 0;
let intervalId;
let running = false;

const timerDisplay = document.getElementById("timer");
const lapsList = document.getElementById("lapsList");

function updateTimer() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    const totalSeconds = Math.floor(elapsedTime / 1000);
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');

    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (!running) {
        running = true;
        startTime = Date.now() - elapsedTime;
        intervalId = setInterval(updateTimer, 1000);
    }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    running = false;
    clearInterval(intervalId);
});

document.getElementById("resetBtn").addEventListener("click", () => {
    running = false;
    clearInterval(intervalId);
    elapsedTime = 0;
    timerDisplay.textContent = "00:00:00";
    lapsList.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {
    if (!running) return;

    const lapItem = document.createElement("li");
    lapItem.textContent = timerDisplay.textContent;
    lapsList.appendChild(lapItem);
});
