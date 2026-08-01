const images = [

"https://images.unsplash.com/photo-1603477849227-705c424d1d80?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJvcGljYWwlMjBiZWFjaHxlbnwwfHwwfHx8MA%3D%3D",

"https://media.istockphoto.com/id/478627080/photo/evening-view-of-ama-dablam.jpg?s=612x612&w=0&k=20&c=GLKvtQt1JVoOB4yR2WI86_fYOmG8WObeZP_QV_gFG_0=",

"https://media.istockphoto.com/id/1446199740/photo/path-through-a-sunlit-forest.jpg?s=612x612&w=0&k=20&c=DuozAED7qfI5E6PcVb4bHtFJ_uM_n1duok56j_liLEA=",

"https://img.magnific.com/free-photo/new-york-city_649448-1679.jpg?semt=ais_hybrid&w=740&q=80"

];



const sliderImage = document.getElementById("sliderImage");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");



let index = 0;



function showImage(){

    sliderImage.src = images[index];

}


nextBtn.addEventListener("click", function(){


    index++;


    if(index >= images.length){

        index = 0;

    }


    showImage();


});



prevBtn.addEventListener("click", function(){


    index--;


    if(index < 0){

        index = images.length - 1;

    }


    showImage();


});



setInterval(function(){


    index++;


    if(index >= images.length){

        index = 0;

    }


    showImage();


},3000);