const button = document.getElementById("toggleBtn");

const header = document.getElementById("header");

const content = document.getElementById("content");

const footer = document.getElementById("footer");



let mode = "light";



button.addEventListener("click", function(){



if(mode == "light"){



    header.style.backgroundColor = "black";

    header.style.color = "white";


    content.style.backgroundColor = "#333";

    content.style.color = "white";


    footer.style.backgroundColor = "black";

    footer.style.color = "white";



    button.innerText = "Switch to Light Mode";


    mode = "dark";



}



else{



    header.style.backgroundColor = "white";

    header.style.color = "black";


    content.style.backgroundColor = "white";

    content.style.color = "black";


    footer.style.backgroundColor = "white";

    footer.style.color = "black";



    button.innerText = "Switch to Dark Mode";


    mode = "light";



}



});