let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");

function updateDisplay() {
  let time = elapsedTime;
  const hours = Math.floor(time / 3600000);
  time %= 3600000;
  const minutes = Math.floor(time / 60000);
  time %= 60000;
  const seconds = Math.floor(time / 1000);

  display.textContent = 
    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

document.getElementById("start").addEventListener("click", () => {
  if (!running) {
    running = true;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 1000);
  }
});

document.getElementById("pause").addEventListener("click", () => {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  updateDisplay();
});
