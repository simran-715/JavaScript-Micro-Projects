const clock = document.getElementById("clock");


function timechange() {
    let time = new Date();
    let hour = time.getHours().toString().padStart(2, 0);
    let meridiem = hour >= 12 ? `PM` : `AM`;
    hour = hour > 12 ? hour - 12 : hour;
    let minutes = time.getMinutes().toString().padStart(2,0);
    let seconds = time.getSeconds().toString().padStart(2,0);
    clock.textContent = `${hour}:${minutes}:${seconds}  ${meridiem}`;

}

setInterval(timechange, 1000);