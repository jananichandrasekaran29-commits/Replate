document.getElementById("ngoForm").addEventListener("submit", function(event){

    event.preventDefault();


    let ngoName = document.querySelector("input[type='text']").value;


    alert(
        "Congratulations 🎉\n\n" +
        ngoName +
        " has been successfully registered with Replate ❤️\n\n" +
        "We will connect you with food donors soon."
    );


    this.reset();


});