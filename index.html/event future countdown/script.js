let button = document.querySelector("#calculateBtn");

button.addEventListener("click", function () {

    let today = new Date(document.querySelector("#todayDate").value);
    let eventDate = new Date(document.querySelector("#eventDate").value);

    let result = document.querySelector("#result");

    if (
        document.querySelector("#todayDate").value === "" ||
        document.querySelector("#eventDate").value === ""
    ) {
        result.innerHTML = "Please select both dates.";
        return;
    }

    let milliseconds = eventDate.getTime() - today.getTime();

    if (milliseconds < 0) {
        result.innerHTML = "Event date must be after today's date.";
        return;
    }

    let seconds = milliseconds / 1000;
    let minutes = seconds / 60;
    let hours = minutes / 60;
    let days = hours / 24;
    let months = days / 30;
    let years = days / 365;

    result.innerHTML = `
        <h3>Remaining Time</h3>

        <p><b>Milliseconds:</b> ${milliseconds}</p>
        <p><b>Seconds:</b> ${seconds.toFixed(2)}</p>
        <p><b>Minutes:</b> ${minutes.toFixed(2)}</p>
        <p><b>Hours:</b> ${hours.toFixed(2)}</p>
        <p><b>Days:</b> ${days.toFixed(2)}</p>
        <p><b>Months (Approx):</b> ${months.toFixed(2)}</p>
        <p><b>Years (Approx):</b> ${years.toFixed(2)}</p>
    `;
});