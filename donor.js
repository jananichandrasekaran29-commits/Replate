document.querySelector("form").addEventListener("submit", function(event){

    event.preventDefault();

    let donorName = document.getElementById("name").value;

    alert(
        "Thank you " + donorName + " ❤️\n\nYour food donation request has been submitted successfully!"
    );

    // QR Code Generate
    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"),{
        text:"DON1001",
        width:200,
        height:200
    });

    this.reset();

});