let timer;
let running = false;
let hours = 0, minutes = 0, seconds = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("start").onclick = function () {
    if (!running) {
        running = true;
        timer = setInterval(runStopwatch, 1000);
    }
};

document.getElementById("pause").onclick = function () {
    running = false;
    clearInterval(timer);
};

document.getElementById("reset").onclick = function () {
    running = false;
    clearInterval(timer);
    hours = minutes = seconds = 0;
    display.innerHTML = "00:00:00";
    laps.innerHTML = "";
};

document.getElementById("lap").onclick = function () {
    if (running) {
        let lapTime = document.createElement("li");
        lapTime.textContent = display.innerHTML;
        laps.appendChild(lapTime);
    }
};

function runStopwatch() {
    seconds++;

    if (seconds === 60) {
        minutes++;
        seconds = 0;
    }
    if (minutes === 60) {
        hours++;
        minutes = 0;
    }

    display.innerHTML =
        (hours < 10 ? "0" + hours : hours) + ":" +
        (minutes < 10 ? "0" + minutes : minutes) + ":" +
        (seconds < 10 ? "0" + seconds : seconds);
}
