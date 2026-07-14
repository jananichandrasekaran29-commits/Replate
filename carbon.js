// =======================================
// Carbon Certificate Generator
// =======================================

document.getElementById("carbonForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("donorName").value;
    let food = document.getElementById("foodItem").value;
    let qty = parseFloat(document.getElementById("quantity").value);
    let date = document.getElementById("date").value;

    // Carbon Calculation (Demo)
    let carbon = (qty * 2.5).toFixed(1);

    // People Helped (Demo)
    let people = Math.max(1, Math.floor(qty * 2));

    // Fill Certificate
    document.getElementById("cName").innerHTML = name;
    document.getElementById("cFood").innerHTML = food;
    document.getElementById("cQty").innerHTML = qty;
    document.getElementById("cCarbon").innerHTML = carbon;
    document.getElementById("cPeople").innerHTML = people;
    document.getElementById("cDate").innerHTML = date;

    // Show Certificate
    document.getElementById("certificate").style.display = "block";

    // Show Download Button
    document.getElementById("downloadBtn").style.display = "inline-block";

    // Scroll to Certificate
    document.getElementById("certificate").scrollIntoView({
        behavior: "smooth"
    });

});


// =======================================
// Download Certificate
// =======================================

document.getElementById("downloadBtn").addEventListener("click", function(){

    // Open Print Dialog (Save as PDF)
    window.print();

    // Show Success Popup
    setTimeout(function(){

        document.getElementById("popup").style.display = "block";

    },500);

});


// =======================================
// Back To Home
// =======================================

function goHome(){

    document.getElementById("popup").style.display = "none";

    window.location.href = "homepage.html";

}