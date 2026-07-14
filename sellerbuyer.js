function openSeller(){

    window.location.href = "seller.html";

}



function openBuyer(){

    window.location.href = "buyer.html";

}




function logout(){

    localStorage.removeItem("loggedIn");

    alert("Logged out successfully!");

    window.location.href = "homepage.html";

}