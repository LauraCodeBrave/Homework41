let count = 0;
let intervalId = null;

const counter = document.getElementById("counter");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
  counter.textContent = count;

  if (count % 2 === 0) {
    counter.style.color = "green";
  } else {
    counter.style.color = "black";
  }
}

startBtn.addEventListener("click", function () {
  if (intervalId !== null) return;

  intervalId = setInterval(function () {
    count++;
    updateDisplay();

    if (count === 20) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
});

stopBtn.addEventListener("click", function () {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener("click", function () {
  clearInterval(intervalId);
  intervalId = null;
  count = 0;
  updateDisplay();
});