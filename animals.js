// =============================
// Animal Donation Form Submit
// =============================

document.getElementById("animalForm").addEventListener("submit", function(event){

    event.preventDefault();

    let donorName = document.getElementById("name").value;
    let animal = document.getElementById("animal").value;
    let food = document.getElementById("food").value;
    let quantity = document.getElementById("quantity").value;

    // Console (Optional)
    console.log("Animal Donation");
    console.log("Donor :", donorName);
    console.log("Animal :", animal);
    console.log("Food :", food);
    console.log("Quantity :", quantity);

    // Show Success Popup
    document.getElementById("popup").style.display = "block";

});


// =============================
// Close Popup
// =============================

function closePopup(){

    // Hide Popup
    document.getElementById("popup").style.display = "none";

    // Reset Form
    document.getElementById("animalForm").reset();

    // Go to Homepage
    window.location.href = "homepage.html";

}