const clock = document.getElementById("clock");

function updateClock() {
    let currentDate = new Date();

    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();
    let seconds = currentDate.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    let currentTime = hours + ":" + minutes + ":" + seconds;

    clock.textContent = currentTime;
}

updateClock();

setInterval(updateClock, 1000);