//  wallclock manuoulation

const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

 function runClock() {
    let now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    // convert into degrees
    let hourDeg = (h % 12) * 30 + m * 0.5 + 180;
    let minDeg = m * 6 + s * 0.1 + 180;
    let secDeg = s * 6 + 180;

    hour.style.transform = `rotate(${hourDeg}deg)`;
    minute.style.transform = `rotate(${minDeg}deg)`;
    second.style.transform = `rotate(${secDeg}deg)`;
};


setInterval(runClock, 1000);


runClock();




// door-open-close-manupulation

function OpenDoor(){
    document.getElementById('door').style.transform= "rotateY(90deg)";

}

function CloseDoor(){
     document.getElementById('door').style.transform= "rotateY(0deg)";
}

