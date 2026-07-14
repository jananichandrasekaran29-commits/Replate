// =======================================
// Food Bridge Register
// =======================================

document.getElementById("registerForm").addEventListener("submit", function(event){

    event.preventDefault();

    // Get Values
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let userType = document.getElementById("userType").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("terms").checked;

    // Check Empty Fields
    if(fullname=="" || email=="" || phone=="" || userType=="" || password=="" || confirmPassword==""){

        alert("⚠ Please fill all the fields.");
        return;

    }

    // Mobile Number Validation
    if(phone.length != 10 || isNaN(phone)){

        alert("⚠ Enter a valid 10-digit mobile number.");
        return;

    }

    // Password Validation
    if(password.length < 6){

        alert("⚠ Password should contain at least 6 characters.");
        return;

    }

    // Confirm Password
    if(password !== confirmPassword){

        alert("❌ Password and Confirm Password do not match.");
        return;

    }

    // Terms Check
    if(!terms){

        alert("⚠ Please accept the Terms & Conditions.");
        return;

    }

    // Save User Details (Local Storage)
    localStorage.setItem("userName", fullname);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPhone", phone);
    localStorage.setItem("userType", userType);

    // Login Status
    localStorage.setItem("loggedIn", "true");

    // Success Message
    alert("🎉 Registration Successful!\n\nWelcome to Food Bridge, " + fullname + " ❤️");

    // Reset Form
    document.getElementById("registerForm").reset();

    // Redirect to Homepage
    window.location.href = "homepage.html";

});