// ================================
// About Page JavaScript
// ================================

// Get Elements
const agree = document.getElementById("agree");
const continueBtn = document.getElementById("continueBtn");

// Disable button when page loads
window.onload = function () {

    continueBtn.disabled = true;

};

// Enable button after checkbox is checked
agree.addEventListener("change", function () {

    if (agree.checked) {

        continueBtn.disabled = false;
        continueBtn.style.background = "#2e7d32";
        continueBtn.style.cursor = "pointer";

    } else {

        continueBtn.disabled = true;
        continueBtn.style.background = "gray";
        continueBtn.style.cursor = "not-allowed";

    }

});

// Continue to Home
continueBtn.addEventListener("click", function () {

    alert("💚 Thank you for reading about REPLATE!");

    window.location.href = "homepage.html";

});