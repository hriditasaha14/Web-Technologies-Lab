const clock = document.getElementById("clock");



function updateClock(){


    const now = new Date();



    let hours = now.getHours();

    let minutes = now.getMinutes();

    let seconds = now.getSeconds();



    let ampm = "AM";



    if(hours >= 12){

        ampm = "PM";

    }



    if(hours > 12){

        hours = hours - 12;

    }



    if(hours == 0){

        hours = 12;

    }



    if(minutes < 10){

        minutes = "0" + minutes;

    }



    if(seconds < 10){

        seconds = "0" + seconds;

    }



    clock.innerText = 
    hours + ":" + minutes + ":" + seconds + " " + ampm;



}



setInterval(updateClock,1000);



updateClock();