const form = document.getElementById("signupForm");


form.addEventListener("submit", function(event){


    event.preventDefault();



    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const phone = document.getElementById("phone").value;



    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const passwordError = document.getElementById("passwordError");

    const confirmError = document.getElementById("confirmError");

    const phoneError = document.getElementById("phoneError");

    const success = document.getElementById("success");

    nameError.innerText = "";

    emailError.innerText = "";

    passwordError.innerText = "";

    confirmError.innerText = "";

    phoneError.innerText = "";

    success.innerText = "";



    let valid = true;


    if(name == ""){

        nameError.innerText = "Name is required";

        valid = false;

    }

    if(!email.includes("@") || !email.includes(".")){


        emailError.innerText = "Invalid email format";

        valid = false;

    }


    if(password.length < 6){


        passwordError.innerText = "Password must be at least 6 characters";

        valid = false;

    }

    if(password != confirmPassword){


        confirmError.innerText = "Password does not match";

        valid = false;

    }



    if(phone == "" || isNaN(phone)){


        phoneError.innerText = "Phone number must contain only digits";

        valid = false;

    }

    if(valid){


        success.innerText = "Registration Successful!";


        form.reset();


    }



});