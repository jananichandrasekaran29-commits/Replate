document.getElementById("alertForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    document.getElementById("message").innerHTML =
    "✅ Emergency Food Request Sent Successfully!";


    this.reset();


    // Move to homepage after 2 seconds
    setTimeout(function(){

        window.location.href = "homepage.html";

    },2000);

});