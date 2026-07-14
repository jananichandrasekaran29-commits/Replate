// ============================
// Check Login Status
// ============================

window.onload = function () {

    let loggedIn = localStorage.getItem("loggedIn");

    let logoutBtn = document.getElementById("logoutBtn");

    if (loggedIn === "true") {

        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
        }

    } else {

        if (logoutBtn) {
            logoutBtn.style.display = "none";
        }

    }

};


// ============================
// Show Login Message
// ============================

function showLoginMessage() {

    const msg = document.getElementById("loginMessage");

    if (!msg) {
        alert("⚠ First you have to Login!");
        return;
    }

    msg.style.display = "block";

    clearTimeout(window.msgTimer);

    window.msgTimer = setTimeout(function () {
        msg.style.display = "none";
    }, 2000);

}


// ============================
// Open Feature
// ============================

function openFeature(page) {

    let loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        showLoginMessage();
        return;

    }

    if (page == "donor") {

        window.location.href = "donor.html";

    }

    else if (page == "ngo") {

        window.location.href = "ngo.html";

    }

    else if (page == "sellerbuyer") {

        window.location.href = "sellerbuyer.html";

    }

    else if (page == "transformation") {

        window.location.href = "transformation.html";

    }

    else if (page == "emergency") {

        window.location.href = "emergency.html";

    }

    else if (page == "qr") {

        window.location.href = "qr.html";

    }

    else if (page == "animals") {

        window.location.href = "animals.html";

    }

    else if (page == "carbon") {

        window.location.href = "carbon.html";

    }

    else if (page == "expired") {

        window.location.href = "expired.html";

    }

}


// ============================
// Logout
// ============================

function logout() {

    let confirmLogout = confirm("Are you sure you want to Logout?");

    if (confirmLogout) {

        localStorage.removeItem("loggedIn");

        alert("✅ Logged Out Successfully!");

        window.location.href = "homepage.html";

    }

}


// ============================
// Next Page
// ============================

function nextPage() {

    let loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {

        showLoginMessage();
        return;

    }

    window.location.href = "nextpage.html";

}