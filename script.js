let startTime = 0;
let updatedTime = 0;
let difference = 0;
let timerInterval;
let running = false;
let lapCounter = 1;

const display = document.getElementById("display");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function startStopwatch() 
{
  startTime = new Date().getTime() - difference;
  timerInterval = setInterval(updateDisplay, 100);
  startStopBtn.textContent = "Pause";
  running = true;
}

function pauseStopwatch() 
{
  clearInterval(timerInterval);
  difference = new Date().getTime() - startTime;
  startStopBtn.textContent = "Start";
  running = false;
}

function resetStopwatch() 
{
  clearInterval(timerInterval);
  difference = 0;
  display.textContent = "00:00:00";
  startStopBtn.textContent = "Start";
  laps.innerHTML = "";
  lapCounter = 1;
  running = false;
}

function updateDisplay()
{
  updatedTime = new Date().getTime() - startTime;
  let hours = Math.floor(updatedTime / (1000 * 60 * 60));
  let minutes = Math.floor((updatedTime % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((updatedTime % (1000 * 60)) / 1000);

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  display.textContent = `${hours}:${minutes}:${seconds}`;
}

function addLap() 
{
  if (running)
{
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCounter++}: ${lapTime}`;
    laps.appendChild(li);
}
}

startStopBtn.addEventListener("click", () => {
  running ? pauseStopwatch() : startStopwatch();
});

resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", addLap);
