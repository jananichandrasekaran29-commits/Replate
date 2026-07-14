function checkFood(){

let expiry = new Date(document.getElementById("expiry").value);
let today = new Date();

today.setHours(0,0,0,0);

let result = document.getElementById("result");

if(expiry < today){

result.innerHTML = `
<h2 style="color:red;">❌ Food Expired</h2>

<p>This food cannot be sold.</p>

<button onclick="convertManure()">
♻ Convert to Organic Manure
</button>
`;

}
else{

result.innerHTML = `
<h2 style="color:green;">✅ Food is Safe to Sell</h2>
`;

}

}

function convertManure(){

document.getElementById("result").innerHTML = `
<h2 style="color:green;">🌱 Converted Successfully!</h2>

<p>The expired food has been marked for <b>Organic Manure Production</b>.</p>

<p>Thank you for reducing food waste ❤️</p>

<button onclick="window.location.href='homepage.html'">
🏠 Back to Home
</button>
`;

}