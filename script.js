

let is24Hour = false;

const clock = document.getElementById("clock");
const toggleBtn = document.getElementById("toggleFormat");


const updateClock = () => {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let amPm = "AM";

    if (!is24Hour) {
        if (hours >= 12) amPm = "PM";
        if (hours > 12) hours = hours - 12;
        if (hours === 0) hours = 12;
    }

    
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    clock.textContent = is24Hour
        ? `${hours}:${minutes}:${seconds}`
        : `${hours}:${minutes}:${seconds} ${amPm}`;
};

setInterval(updateClock, 1000);


toggleBtn.addEventListener("click", () => {
    is24Hour = !is24Hour;
    toggleBtn.textContent = is24Hour
        ? "Switch to 12 Hour"
        : "Switch to 24 Hour";
});




let time = 0;
let timer = null;

const stopwatch = document.getElementById("stopwatch");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");


const updateStopwatch = () => {
    time++;

    let hrs = Math.floor(time / 3600);
    let mins = Math.floor((time % 3600) / 60);
    let secs = time % 60;

    hrs = hrs < 10 ? "0" + hrs : hrs;
    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;

    stopwatch.textContent = `${hrs}:${mins}:${secs}`;
};


startBtn.addEventListener("click", () => {
    if (timer === null) {
        timer = setInterval(updateStopwatch, 1000);
    }
});


stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});


resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    time = 0;
    stopwatch.textContent = "00:00:00";
});


