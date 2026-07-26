let button = document.querySelector("#btn");

button.addEventListener("click", function(){

    let eventDate = new Date(document.querySelector("#eventDate").value);
    let today = new Date();

    let result = document.querySelector("#result");

    if(document.querySelector("#eventDate").value==""){
        result.innerHTML="Please select an event date.";
        return;
    }

    let difference = eventDate.getTime() - today.getTime();

    if(difference < 0){
        result.innerHTML="This event date has already passed.";
        return;
    }

    let days = Math.floor(difference / (1000 * 60 * 60 * 24));

    let hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    let minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    let seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    result.innerHTML = `
    <h3>Remaining Time</h3>

    <p>Remaining Days: ${days}</p>
    <p>Remaining Hours: ${hours}</p>
    <p>Remaining Minutes: ${minutes}</p>
    <p>Remaining Seconds: ${seconds}</p>
    `;
});