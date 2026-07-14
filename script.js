// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {

    // Fade in the content
    const content = document.querySelector(".content");
    content.style.opacity = "0";
    content.style.transform = "translate(-50%, -40%)";

    setTimeout(() => {
        content.style.transition = "all 1.2s ease";
        content.style.opacity = "1";
        content.style.transform = "translate(-50%, -50%)";
    }, 200);

    // Welcome message
    setTimeout(() => {
        alert("🌱 Welcome to REPLATE!\nTogether we can reduce food waste and fight hunger.");
    }, 800);

    // Button click animation
    const button = document.querySelector(".btn");

    button.addEventListener("click", function (e) {
        this.style.transform = "scale(0.95)";

        setTimeout(() => {
            this.style.transform = "scale(1)";
        }, 150);
    });

    // Logo hover effect
    const logo = document.querySelector(".top-logo img");

    logo.addEventListener("mouseenter", () => {
        logo.style.transition = "0.4s";
        logo.style.transform = "rotate(10deg) scale(1.1)";
    });

    logo.addEventListener("mouseleave", () => {
        logo.style.transform = "rotate(0deg) scale(1)";
    });

});

// Press Enter to open homepage
document.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        window.location.href = "homepage.html";
    }

});