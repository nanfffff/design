"use strict";

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function phaseFor(remainingSeconds, totalSeconds) {
  if (remainingSeconds <= 0) return "red";
  if (totalSeconds > 0 && remainingSeconds / totalSeconds <= 0.2) return "yellow";
  return "green";
}

if (typeof module !== "undefined") {
  module.exports = { formatTime, phaseFor };
}

if (typeof document !== "undefined") {
  const display = document.querySelector("#display");
  const status = document.querySelector("#status");
  const progressBar = document.querySelector("#progress-bar");
  const startPauseButton = document.querySelector("#start-pause");
  const resetButton = document.querySelector("#reset");
  const minutesInput = document.querySelector("#minutes");
  const presetButtons = [...document.querySelectorAll("[data-minutes]")];
  const lights = {
    red: document.querySelector("#light-red"),
    yellow: document.querySelector("#light-yellow"),
    green: document.querySelector("#light-green"),
  };

  let totalSeconds = 25 * 60;
  let remainingSeconds = totalSeconds;
  let deadline = null;
  let intervalId = null;

  function render(message) {
    const phase = phaseFor(remainingSeconds, totalSeconds);
    display.textContent = formatTime(remainingSeconds);
    status.textContent = message || (
      phase === "red" ? "Time is up" :
      phase === "yellow" ? "Almost there" :
      intervalId ? "Focus" : "Ready"
    );
    progressBar.style.width = `${totalSeconds ? (remainingSeconds / totalSeconds) * 100 : 0}%`;
    progressBar.style.background = phase === "red" ? "#ef5350" : phase === "yellow" ? "#ffca28" : "#66bb6a";
    Object.entries(lights).forEach(([name, element]) => {
      element.classList.toggle("on", name === phase);
    });
  }

  function stopInterval() {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
    deadline = null;
    startPauseButton.textContent = remainingSeconds > 0 && remainingSeconds < totalSeconds ? "Resume" : "Start";
  }

  function beep() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.12, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.6);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.6);
  }

  function tick() {
    remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    render();
    if (remainingSeconds === 0) {
      stopInterval();
      startPauseButton.textContent = "Start";
      beep();
    }
  }

  function setDuration(minutes) {
    const safeMinutes = Math.min(999, Math.max(1, Math.round(Number(minutes) || 25)));
    stopInterval();
    totalSeconds = safeMinutes * 60;
    remainingSeconds = totalSeconds;
    minutesInput.value = safeMinutes;
    presetButtons.forEach((button) => {
      button.classList.toggle("active", Number(button.dataset.minutes) === safeMinutes);
    });
    startPauseButton.textContent = "Start";
    render("Ready");
  }

  startPauseButton.addEventListener("click", () => {
    if (intervalId) {
      remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      stopInterval();
      render("Paused");
      return;
    }
    if (remainingSeconds === 0) remainingSeconds = totalSeconds;
    deadline = Date.now() + remainingSeconds * 1000;
    intervalId = window.setInterval(tick, 250);
    startPauseButton.textContent = "Pause";
    render("Focus");
  });

  resetButton.addEventListener("click", () => setDuration(totalSeconds / 60));
  document.querySelector("#set-custom").addEventListener("click", () => setDuration(minutesInput.value));
  presetButtons.forEach((button) => {
    button.addEventListener("click", () => setDuration(button.dataset.minutes));
  });

  render("Ready");
}
