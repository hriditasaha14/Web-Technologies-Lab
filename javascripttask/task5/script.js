const button = document.getElementById("analyzeBtn");

const textInput = document.getElementById("textInput");

const result = document.getElementById("result");



button.addEventListener("click", function(){


    let text = textInput.value;



    if(text.trim()==""){


        result.innerText = "Please enter some text";

        return;


    }



    let characters = text.length;



    let words = text.trim().split(/\s+/).length;



    let reverseText = text.split("").reverse().join("");



    result.innerHTML =

    "Total Characters: " + characters +
    "<br>" +

    "Total Words: " + words +
    "<br><br>" +

    "Reversed Text: " + reverseText;



});