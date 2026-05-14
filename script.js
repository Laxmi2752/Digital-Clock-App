function showTime() {

    let date = new Date();

    let hours = date.getHours();

    let minutes = date.getMinutes();

    let seconds = date.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    if (hours > 12) {
        hours = hours - 12;
    }

    if (hours == 0) {
        hours = 12;
    }

    // Add leading zero
    if (hours < 10) {
        hours = "0" + hours;
    }

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    let currentTime =
        hours + ":" +
        minutes + ":" +
        seconds + " " + ampm;

    document.getElementById("clock").innerText =
        currentTime;

    // Show Date
    let today = date.toDateString();

    document.getElementById("date").innerText =
        today;
}

// Update every second
setInterval(showTime, 1000);

// Run immediately
showTime();