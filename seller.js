document.getElementById("sellerForm").addEventListener("submit", function(event){

    event.preventDefault();


    let businessName = document.querySelector("input[type='text']").value;


    alert(
        "Thank you ❤️\n\n" +
        businessName +
        " food details have been added successfully!\n\n" +
        "Buyers and NGOs can now view your available food."
    );


    this.reset();


});



function logout(){

    localStorage.removeItem("loggedIn");

    alert("Logged out successfully!");

    window.location.href="homepage.html";

}