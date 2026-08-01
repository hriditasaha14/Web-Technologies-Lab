const header = document.getElementById("header");

const footer = document.getElementById("footer");

const themeBtn = document.getElementById("themeBtn");



let mode = "light";



// Theme Switcher

themeBtn.addEventListener("click", function(){


if(mode=="light"){


    document.body.style.backgroundColor="black";

    document.body.style.color="white";


    header.style.backgroundColor="gray";

    footer.style.backgroundColor="gray";


    themeBtn.innerText="Switch to Light Mode";


    mode="dark";


}


else{


    document.body.style.backgroundColor="white";

    document.body.style.color="black";


    header.style.backgroundColor="white";

    footer.style.backgroundColor="white";


    themeBtn.innerText="Switch to Dark Mode";


    mode="light";


}


});






// Time Greeting


function showGreeting(){


const hour = new Date().getHours();


const greeting = document.getElementById("greeting");



if(hour < 12){

    greeting.innerText="Good Morning";

}


else if(hour < 18){

    greeting.innerText="Good Afternoon";

}


else{

    greeting.innerText="Good Evening";

}


}



showGreeting();







// Section Toggle


const about = document.getElementById("about");

const projects = document.getElementById("projects");

const contact = document.getElementById("contact");



document.getElementById("aboutLink").addEventListener("click",function(){


about.style.display="block";

projects.style.display="none";

contact.style.display="none";


});



document.getElementById("projectLink").addEventListener("click",function(){


about.style.display="none";

projects.style.display="block";

contact.style.display="none";


});




document.getElementById("contactLink").addEventListener("click",function(){


about.style.display="none";

projects.style.display="none";

contact.style.display="block";


});







// Contact Validation


const form=document.getElementById("contactForm");


form.addEventListener("submit",function(event){


event.preventDefault();



const name=document.getElementById("name").value;

const email=document.getElementById("email").value;

const message=document.getElementById("message").value;



const nameError=document.getElementById("nameError");

const emailError=document.getElementById("emailError");

const messageError=document.getElementById("messageError");

const success=document.getElementById("success");



nameError.innerText="";

emailError.innerText="";

messageError.innerText="";

success.innerText="";



let valid=true;




if(name==""){


nameError.innerText="Name is required";

valid=false;


}



if(!email.includes("@") || !email.includes(".")){


emailError.innerText="Invalid email format";

valid=false;


}



if(message.length < 10){


messageError.innerText="Message must be at least 10 characters";

valid=false;


}



if(valid){


success.innerText="Message Sent Successfully!";


form.reset();


}



});