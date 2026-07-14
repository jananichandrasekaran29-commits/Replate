// Search Food
function searchFood() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card){

        let foodName = card.getAttribute("data-name").toLowerCase();

        if(foodName.includes(input)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

}


// Open Popup
function showBuyerForm(food){

    document.getElementById("popup").style.display = "block";

    document.getElementById("foodName").value = food;

}


// Close Popup
function closePopup(){

    document.getElementById("popup").style.display = "none";

    document.getElementById("buyerForm").reset();

}


// Submit Order
document.getElementById("buyerForm").addEventListener("submit", function(e){

    e.preventDefault();

    let buyerName = document.getElementById("buyerName").value;

    let phone = document.getElementById("buyerPhone").value;

    let address = document.getElementById("buyerAddress").value;

    let quantity = document.getElementById("buyerQuantity").value;

    let food = document.getElementById("foodName").value;

    let ordersList = document.getElementById("ordersList");

    // Remove "No Orders Yet"
    if(ordersList.querySelector(".order-box")){
        ordersList.innerHTML = "";
    }

    // Create Order Card
    let order = document.createElement("div");

    order.className = "order-item";

    order.innerHTML = `

        <h3>🍽 ${food}</h3>

        <p><b>Buyer:</b> ${buyerName}</p>

        <p><b>Phone:</b> ${phone}</p>

        <p><b>Address:</b> ${address}</p>

        <p><b>Quantity:</b> ${quantity}</p>

        <p style="color:green;font-weight:bold;">
        ✅ Order Placed Successfully
        </p>

    `;

    ordersList.appendChild(order);

    alert("🎉 Order Placed Successfully!");

    closePopup();

});


// Logout
function logout(){

    let confirmLogout = confirm("Do you want to logout?");

    if(confirmLogout){

        window.location.href = "homepage.html";

    }

}


// Close popup when clicking outside
window.onclick = function(event){

    let popup = document.getElementById("popup");

    if(event.target == popup){

        closePopup();

    }

}