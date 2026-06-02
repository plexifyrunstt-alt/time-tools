let countdownInterval;
let timerInterval;
let stopwatchInterval;

let stopwatchStartTime = 0;
let stopwatchElapsedTime = 0;
let stopwatchRunning = false;

let userName = "";

function startApp() {
  const name = document.getElementById("nameInput").value;

  if (name.trim() === "") {
    alert("Please type your name first.");
    return;
  }

  userName = name.trim();

  document.getElementById("welcomeScreen").style.display = "none";
  document.getElementById("menuScreen").style.display = "flex";

  document.getElementById("menuGreeting").textContent =
    "Hi " + userName + ", where would you like to start?";
}

function showTool(screenId) {
  document.getElementById("menuScreen").style.display = "none";

  document.getElementById("countdownScreen").style.display = "none";
  document.getElementById("stopwatchScreen").style.display = "none";
  document.getElementById("timerScreen").style.display = "none";

  document.getElementById(screenId).style.display = "flex";

  if (screenId === "countdownScreen") {
    updateTimezoneClock();
  }
}

function goBack() {
  document.getElementById("countdownScreen").style.display = "none";
  document.getElementById("stopwatchScreen").style.display = "none";
  document.getElementById("timerScreen").style.display = "none";

  document.getElementById("menuScreen").style.display = "flex";
}

function getTimezoneShortName(timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timeZone,
    timeZoneName: "short"
  }).formatToParts(new Date());

  const zone = parts.find(part => part.type === "timeZoneName");
  return zone ? zone.value : "";
}

function getTimezoneTime(timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date());
}

function updateTimezoneClock() {
  const timeZone = document.getElementById("timezoneSelect").value;
  const shortName = getTimezoneShortName(timeZone);
  const currentTime = getTimezoneTime(timeZone);

  document.getElementById("timezoneClock").textContent =
    shortName + " " + currentTime;
}

setInterval(updateTimezoneClock, 1000);

function startCountdown() {
  clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    updateTimezoneClock();

    const input = document.getElementById("targetTime").value;

    if (!input) {
      document.getElementById("countdown").textContent = "Please pick a time.";
      return;
    }

    const timeZone = document.getElementById("timezoneSelect").value;

    const now = new Date();

    const nowInSelectedZone = new Date(
      now.toLocaleString("en-US", { timeZone: timeZone })
    );

    const [hours, minutes] = input.split(":");

    let target = new Date(nowInSelectedZone);
    target.setHours(Number(hours), Number(minutes), 0, 0);

    if (target < nowInSelectedZone) {
      target.setDate(target.getDate() + 1);
    }

    const difference = target - nowInSelectedZone;

    const hrs = Math.floor(difference / 1000 / 60 / 60);
    const mins = Math.floor((difference / 1000 / 60) % 60);
    const secs = Math.floor((difference / 1000) % 60);

    document.getElementById("countdown").textContent =
      hrs + "h " + mins + "m " + secs + "s remaining";
  }, 1000);
}

function startTimer() {
  clearInterval(timerInterval);

  let seconds = Number(document.getElementById("timerMinutes").value) * 60;

  if (seconds <= 0) {
    alert("Please enter minutes for the timer.");
    return;
  }

  timerInterval = setInterval(() => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    document.getElementById("timer").textContent =
      String(mins).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0");

    if (seconds <= 0) {
      clearInterval(timerInterval);
      alert("Timer done!");
    }

    seconds--;
  }, 1000);
}

function startStopwatch() {
  if (stopwatchRunning) {
    return;
  }

  stopwatchRunning = true;
  stopwatchStartTime = performance.now() - stopwatchElapsedTime;

  stopwatchInterval = setInterval(() => {
    stopwatchElapsedTime = performance.now() - stopwatchStartTime;
    displayStopwatch(stopwatchElapsedTime);
  }, 10);
}

function stopStopwatch() {
  stopwatchRunning = false;
  clearInterval(stopwatchInterval);
}

function resetStopwatch() {
  stopwatchRunning = false;
  clearInterval(stopwatchInterval);

  stopwatchStartTime = 0;
  stopwatchElapsedTime = 0;

  document.getElementById("stopwatch").textContent = "00:00:00.000";
}

function displayStopwatch(milliseconds) {
  const totalMilliseconds = Math.floor(milliseconds);

  const hrs = Math.floor(totalMilliseconds / 3600000);
  const mins = Math.floor((totalMilliseconds % 3600000) / 60000);
  const secs = Math.floor((totalMilliseconds % 60000) / 1000);
  const ms = totalMilliseconds % 1000;

  document.getElementById("stopwatch").textContent =
    String(hrs).padStart(2, "0") + ":" +
    String(mins).padStart(2, "0") + ":" +
    String(secs).padStart(2, "0") + "." +
    String(ms).padStart(3, "0");
}