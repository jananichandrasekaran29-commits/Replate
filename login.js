
// ==============================
// FOOD BRIDGE LOGIN SYSTEM
// ==============================


// Show / Hide Password

function togglePassword(){

    let password = document.getElementById("password");


    if(password.type === "password"){

        password.type = "text";

    }

    else{

        password.type = "password";

    }

}




// Login Button

document.getElementById("login").addEventListener("click",function(){


    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value.trim();

    let role = document.querySelector(
        'input[name="role"]:checked'
    );

    let terms = document.getElementById("terms").checked;


    let message = document.getElementById("message");




    // Email Check

    if(email === ""){


        message.style.color="red";

        message.innerHTML="❌ Enter your email";

        return;


    }




    // Password Check

    if(password === ""){


        message.style.color="red";

        message.innerHTML="❌ Enter your password";

        return;


    }




    if(password.length < 6){


        message.style.color="red";

        message.innerHTML=
        "❌ Password must contain 6 characters";


        return;


    }





    // Role Check


    if(role == null){


        message.style.color="red";

        message.innerHTML=
        "❌ Select your login role";


        return;


    }





    // Terms Check


    if(!terms){


        message.style.color="red";

        message.innerHTML=
        "❌ Accept Terms & Conditions";


        return;


    }





    // Save Login Information


    localStorage.setItem(
        "loggedIn",
        "true"
    );


    localStorage.setItem(
        "userEmail",
        email
    );


    localStorage.setItem(
        "userRole",
        role.value
    );





    message.style.color="green";


    message.innerHTML=
    "✅ Login Successful...";





    // Go To Homepage


    setTimeout(function(){


        window.location.href="homepage.html";


    },1500);



});





// ==============================
// HOMEPAGE BOX CONTROL
// ==============================


// Put this function also in homepage.html
// for your 9 boxes


function openPage(page){



    let loginStatus =
    localStorage.getItem("loggedIn");



    if(loginStatus !== "true"){


        alert("Please Login First");


        window.location.href="login.html";


        return;


    }



    window.location.href=page;


}






// ==============================
// LOGOUT FUNCTION
// ==============================


function logout(){


    localStorage.removeItem("loggedIn");

    localStorage.removeItem("userEmail");

    localStorage.removeItem("userRole");



    alert("Logout Successfully");


    window.location.href="login.html";


}