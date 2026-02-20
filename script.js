let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let lastLapTime = 0;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("lapsList");

function formatTime(time) {
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(milliseconds).padStart(2, "0")}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function startPause() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);

    startPauseBtn.textContent = "Pause";
    running = true;
  } else {
    clearInterval(timerInterval);
    startPauseBtn.textContent = "Start";
    running = false;
  }
}

function reset() {
  clearInterval(timerInterval);
  elapsedTime = 0;
  lastLapTime = 0;
  lapsList.innerHTML = "";
  updateDisplay();
  startPauseBtn.textContent = "Start";
  running = false;
}

function addLap() {
  if (!running) return;

  const lapTime = elapsedTime - lastLapTime;
  lastLapTime = elapsedTime;

  const li = document.createElement("li");
  li.textContent = `Volta ${lapsList.children.length + 1} — ${formatTime(lapTime)}`;
  lapsList.prepend(li);
}

startPauseBtn.addEventListener("click", startPause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", addLap);
