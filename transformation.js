// ===============================
// FOOD TRANSFORMATION DATABASE
// ===============================

const foodDatabase = {

    "pizza": {
        recipes: [
            "Pizza Sandwich",
            "Pizza Toast",
            "Pizza Pasta Bake",
            "Cheesy Pizza Roll"
        ],
        storage: "Store in refrigerator. Best within 2 days.",
        shelfLife: "2 Days",
        nutrition: "Carbohydrates, Protein, Calcium",
        animalFeed: "Not Recommended",
        compost: "Compost if spoiled.",
        safety: "Reheat before eating."
    },

    "burger": {
        recipes: [
            "Burger Wrap",
            "Burger Salad",
            "Burger Patty Rice Bowl",
            "Mini Burger Bites"
        ],
        storage: "Refrigerate immediately.",
        shelfLife: "24 Hours",
        nutrition: "Protein, Carbohydrates, Fat",
        animalFeed: "Not Recommended",
        compost: "Compost after spoilage.",
        safety: "Do not consume after 2 hours at room temperature."
    },

    "biryani": {
        recipes: [
            "Biryani Fried Rice",
            "Biryani Cutlet",
            "Biryani Wrap",
            "Stuffed Paratha"
        ],
        storage: "Keep refrigerated.",
        shelfLife: "24 Hours",
        nutrition: "Carbs, Protein, Iron",
        animalFeed: "Not Recommended",
        compost: "Spoiled food can be composted.",
        safety: "Heat above 75°C before eating."
    },

    "idli": {
        recipes: [
            "Chilli Idli",
            "Idli Fry",
            "Masala Idli",
            "Idli Upma"
        ],
        storage: "Store in fridge.",
        shelfLife: "2 Days",
        nutrition: "Low Fat, Carbohydrates",
        animalFeed: "Can be given in small quantity.",
        compost: "Suitable for compost.",
        safety: "Steam again before eating."
    },

    "dosa": {
        recipes: [
            "Dosa Pizza",
            "Dosa Wrap",
            "Dosa Chips",
            "Masala Dosa Roll"
        ],
        storage: "Refrigerate.",
        shelfLife: "1 Day",
        nutrition: "Carbohydrates, Protein",
        animalFeed: "Small quantity only.",
        compost: "Yes",
        safety: "Reheat before serving."
    },

    "rice": {
        recipes: [
            "Fried Rice",
            "Lemon Rice",
            "Curd Rice",
            "Tomato Rice"
        ],
        storage: "Store below 5°C.",
        shelfLife: "24 Hours",
        nutrition: "High Carbohydrates",
        animalFeed: "Suitable for cattle in moderation.",
        compost: "Yes",
        safety: "Never keep cooked rice outside for long."
    },

    "bread": {
        recipes: [
            "Bread Upma",
            "Bread Pizza",
            "French Toast",
            "Bread Roll"
        ],
        storage: "Keep in cool dry place.",
        shelfLife: "3 Days",
        nutrition: "Carbohydrates, Fibre",
        animalFeed: "Limited quantity.",
        compost: "Yes",
        safety: "Discard if mould appears."
    },

    "pasta": {
        recipes: [
            "Pasta Bake",
            "Pasta Salad",
            "Cheesy Pasta",
            "Pasta Soup"
        ],
        storage: "Keep refrigerated.",
        shelfLife: "2 Days",
        nutrition: "Carbohydrates",
        animalFeed: "Not Recommended",
        compost: "Spoiled only.",
        safety: "Heat properly before eating."
    },

    "noodles": {
        recipes: [
            "Noodle Cutlet",
            "Noodle Soup",
            "Spring Roll",
            "Stir Fry"
        ],
        storage: "Store below 5°C.",
        shelfLife: "24 Hours",
        nutrition: "Carbohydrates",
        animalFeed: "Not Recommended",
        compost: "Spoiled only.",
        safety: "Consume after reheating."
    },

    "cake": {
        recipes: [
            "Cake Pops",
            "Cake Shake",
            "Cake Pudding",
            "Cake Trifle"
        ],
        storage: "Refrigerate.",
        shelfLife: "3 Days",
        nutrition: "Sugar, Fat",
        animalFeed: "Not Recommended",
        compost: "Yes if spoiled.",
        safety: "Avoid stale cream cakes."
    }

};
// ===============================
// MORE FOOD DATABASE
// ===============================

Object.assign(foodDatabase, {

"milk":{
recipes:[
"Milkshake",
"Paneer",
"Curd",
"Kheer"
],
storage:"Keep refrigerated below 5°C.",
shelfLife:"2 Days",
nutrition:"Calcium, Protein, Vitamin D",
animalFeed:"Suitable for calves in moderation.",
compost:"Spoiled milk can be composted.",
safety:"Do not consume if sour."
},

"egg":{
recipes:[
"Egg Curry",
"Egg Fried Rice",
"Egg Sandwich",
"Omelette Roll"
],
storage:"Refrigerate immediately.",
shelfLife:"7 Days",
nutrition:"Protein, Vitamin B12",
animalFeed:"Not Recommended",
compost:"Eggshells can be composted.",
safety:"Cook completely before eating."
},

"chicken":{
recipes:[
"Chicken Sandwich",
"Chicken Wrap",
"Chicken Fried Rice",
"Chicken Soup"
],
storage:"Store below 4°C.",
shelfLife:"2 Days",
nutrition:"High Protein, Iron",
animalFeed:"Not Recommended",
compost:"Only if spoiled.",
safety:"Cook to 75°C."
},

"fish":{
recipes:[
"Fish Curry",
"Fish Fry",
"Fish Sandwich",
"Fish Cutlet"
],
storage:"Keep refrigerated.",
shelfLife:"1 Day",
nutrition:"Protein, Omega-3",
animalFeed:"Not Recommended",
compost:"Yes if spoiled.",
safety:"Avoid bad smell before eating."
},

"paneer":{
recipes:[
"Paneer Butter Masala",
"Paneer Roll",
"Paneer Fried Rice",
"Paneer Sandwich"
],
storage:"Keep refrigerated.",
shelfLife:"2 Days",
nutrition:"Protein, Calcium",
animalFeed:"Not Recommended",
compost:"Spoiled only.",
safety:"Keep below 5°C."
},

"salad":{
recipes:[
"Salad Wrap",
"Veg Sandwich",
"Salad Bowl",
"Healthy Mix"
],
storage:"Keep chilled.",
shelfLife:"1 Day",
nutrition:"Fibre, Vitamins",
animalFeed:"Suitable for cattle.",
compost:"Excellent for compost.",
safety:"Wash vegetables properly."
},

"sandwich":{
recipes:[
"Grilled Sandwich",
"Cheese Toast",
"Sandwich Pizza",
"Club Sandwich"
],
storage:"Refrigerate.",
shelfLife:"1 Day",
nutrition:"Carbs, Protein",
animalFeed:"Limited quantity.",
compost:"Spoiled only.",
safety:"Keep away from heat."
},

"chapati":{
recipes:[
"Chapati Roll",
"Kothu Chapati",
"Chapati Chips",
"Chapati Noodles"
],
storage:"Keep in airtight container.",
shelfLife:"2 Days",
nutrition:"Carbohydrates, Fibre",
animalFeed:"Suitable in moderation.",
compost:"Yes",
safety:"Reheat before eating."
},

"pongal":{
recipes:[
"Pongal Cutlet",
"Pongal Balls",
"Pongal Fry",
"Spicy Pongal"
],
storage:"Keep refrigerated.",
shelfLife:"1 Day",
nutrition:"Protein, Carbs",
animalFeed:"Suitable for cattle.",
compost:"Yes",
safety:"Heat before eating."
},

"upma":{
recipes:[
"Upma Cutlet",
"Upma Balls",
"Stuffed Upma Roll",
"Upma Pancake"
],
storage:"Store below 5°C.",
shelfLife:"1 Day",
nutrition:"Carbohydrates",
animalFeed:"Limited quantity.",
compost:"Yes",
safety:"Consume fresh."
},

"sushi":{
recipes:[
"Sushi Bowl",
"Sushi Roll",
"Rice Sushi",
"Veg Sushi"
],
storage:"Keep chilled.",
shelfLife:"24 Hours",
nutrition:"Protein, Omega-3",
animalFeed:"Not Recommended",
compost:"Spoiled only.",
safety:"Consume fresh."
},

"momos":{
recipes:[
"Fried Momos",
"Momos Soup",
"Cheese Momos",
"Momos Stir Fry"
],
storage:"Refrigerate.",
shelfLife:"2 Days",
nutrition:"Protein, Carbs",
animalFeed:"Not Recommended",
compost:"Spoiled only.",
safety:"Steam before eating."
},

"ice cream":{
recipes:[
"Milkshake",
"Ice Cream Cake",
"Smoothie",
"Dessert Bowl"
],
storage:"Keep frozen.",
shelfLife:"1 Month",
nutrition:"Calcium, Sugar",
animalFeed:"Not Recommended",
compost:"No",
safety:"Do not refreeze after melting."
},

"cookies":{
recipes:[
"Cookie Shake",
"Cookie Crumble",
"Ice Cream Topping",
"Chocolate Dessert"
],
storage:"Keep dry.",
shelfLife:"30 Days",
nutrition:"Carbohydrates",
animalFeed:"Not Recommended",
compost:"Spoiled only.",
safety:"Store airtight."
},

"fruits":{
recipes:[
"Fruit Salad",
"Smoothie",
"Fresh Juice",
"Fruit Bowl"
],
storage:"Store according to fruit type.",
shelfLife:"3-7 Days",
nutrition:"Vitamin C, Fibre",
animalFeed:"Suitable for many animals.",
compost:"Excellent for compost.",
safety:"Wash before eating."
}

});
Object.assign(foodDatabase,{

"curd":{
recipes:["Curd Rice","Buttermilk","Raita","Curd Dip"],
storage:"Keep refrigerated.",
shelfLife:"2 Days",
nutrition:"Calcium, Protein, Probiotics",
animalFeed:"Suitable in moderation.",
compost:"Yes if spoiled.",
safety:"Keep below 5°C."
},

"poori":{
recipes:["Poori Chaat","Masala Poori","Poori Chips","Poori Roll"],
storage:"Store airtight.",
shelfLife:"1 Day",
nutrition:"Carbohydrates",
animalFeed:"Limited quantity.",
compost:"Yes",
safety:"Reheat before eating."
},

"parotta":{
recipes:["Kothu Parotta","Parotta Roll","Chilli Parotta","Egg Parotta"],
storage:"Refrigerate.",
shelfLife:"2 Days",
nutrition:"Carbohydrates",
animalFeed:"Limited quantity.",
compost:"Yes",
safety:"Heat before serving."
},

"samosa":{
recipes:["Samosa Chaat","Crushed Samosa","Samosa Wrap","Samosa Sandwich"],
storage:"Refrigerate.",
shelfLife:"2 Days",
nutrition:"Carbohydrates, Fat",
animalFeed:"Not Recommended",
compost:"Yes",
safety:"Reheat well."
},

"vada":{
recipes:["Curd Vada","Vada Curry","Vada Chaat","Vada Fry"],
storage:"Store in fridge.",
shelfLife:"1 Day",
nutrition:"Protein",
animalFeed:"Small quantity.",
compost:"Yes",
safety:"Consume fresh."
},

"juice":{
recipes:["Smoothie","Fruit Popsicle","Mocktail","Fruit Bowl"],
storage:"Keep refrigerated.",
shelfLife:"24 Hours",
nutrition:"Vitamins",
animalFeed:"Suitable depending on ingredients.",
compost:"Yes",
safety:"Consume fresh."
},

"apple":{
recipes:["Apple Pie","Apple Juice","Fruit Salad","Apple Smoothie"],
storage:"Cool dry place.",
shelfLife:"7 Days",
nutrition:"Vitamin C, Fibre",
animalFeed:"Suitable in moderation.",
compost:"Yes",
safety:"Wash before eating."
},

"banana":{
recipes:["Banana Shake","Banana Chips","Banana Cake","Fruit Bowl"],
storage:"Room temperature.",
shelfLife:"5 Days",
nutrition:"Potassium, Fibre",
animalFeed:"Suitable.",
compost:"Yes",
safety:"Avoid overripe bananas with mould."
},

"orange":{
recipes:["Orange Juice","Fruit Salad","Orange Cake","Smoothie"],
storage:"Cool place.",
shelfLife:"7 Days",
nutrition:"Vitamin C",
animalFeed:"Suitable in moderation.",
compost:"Yes",
safety:"Wash peel before cutting."
},

"mango":{
recipes:["Mango Shake","Mango Ice Cream","Mango Pickle","Fruit Salad"],
storage:"Room temperature.",
shelfLife:"5 Days",
nutrition:"Vitamin A, Vitamin C",
animalFeed:"Suitable.",
compost:"Yes",
safety:"Wash before eating."
},

"tea":{
recipes:["Masala Tea","Milk Tea","Lemon Tea","Iced Tea"],
storage:"Consume immediately.",
shelfLife:"12 Hours",
nutrition:"Antioxidants",
animalFeed:"Not Recommended",
compost:"Tea leaves can be composted.",
safety:"Avoid stale tea."
},

"coffee":{
recipes:["Cold Coffee","Coffee Shake","Coffee Ice Cream","Mocha"],
storage:"Consume fresh.",
shelfLife:"12 Hours",
nutrition:"Antioxidants",
animalFeed:"Not Recommended",
compost:"Coffee grounds can be composted.",
safety:"Avoid excessive sugar."
},

"salmon":{
recipes:["Grilled Salmon","Salmon Salad","Salmon Rice Bowl","Salmon Sandwich"],
storage:"Keep refrigerated.",
shelfLife:"1 Day",
nutrition:"Protein, Omega-3",
animalFeed:"Not Recommended",
compost:"Yes if spoiled.",
safety:"Cook thoroughly."
},

"vegetables":{
recipes:["Veg Soup","Veg Curry","Mixed Veg Rice","Veg Cutlet"],
storage:"Keep refrigerated.",
shelfLife:"3 Days",
nutrition:"Fibre, Vitamins",
animalFeed:"Suitable.",
compost:"Excellent for compost.",
safety:"Wash thoroughly."
},

"sweets":{
recipes:["Sweet Lassi","Dessert Bowl","Sweet Pudding","Fusion Dessert"],
storage:"Refrigerate.",
shelfLife:"3 Days",
nutrition:"Sugar",
animalFeed:"Not Recommended",
compost:"Spoiled only.",
safety:"Avoid spoiled milk sweets."
}

});
// ===============================
// SEARCH & DISPLAY FUNCTION
// ===============================

function transformFood() {

    const input = document
        .getElementById("foodInput")
        .value
        .trim()
        .toLowerCase();

    if (input === "") {
        alert("Please enter a food name.");
        return;
    }

    const food = foodDatabase[input];

    document.getElementById("resultSection").style.display = "block";

    if (!food) {

        document.getElementById("foodTitle").innerHTML =
            "❌ Food Not Found";

        document.getElementById("recipeList").innerHTML =
            "<li>No recipe available.</li>";

        document.getElementById("storageText").innerHTML =
            "No information available.";

        document.getElementById("shelfLife").innerHTML =
            "Unknown";

        document.getElementById("nutrition").innerHTML =
            "Unknown";

        document.getElementById("animalFeed").innerHTML =
            "Unknown";

        document.getElementById("compost").innerHTML =
            "Unknown";

        document.getElementById("safety").innerHTML =
            "No safety information.";

        return;
    }

    document.getElementById("foodTitle").innerHTML =
        "🍽 " + input.toUpperCase();

    let recipeHTML = "";

    food.recipes.forEach(function(recipe){

        recipeHTML += "<li>" + recipe + "</li>";

    });

    document.getElementById("recipeList").innerHTML =
        recipeHTML;

    document.getElementById("storageText").innerHTML =
        food.storage;

    document.getElementById("shelfLife").innerHTML =
        food.shelfLife;

    document.getElementById("nutrition").innerHTML =
        food.nutrition;

    document.getElementById("animalFeed").innerHTML =
        food.animalFeed;

    document.getElementById("compost").innerHTML =
        food.compost;

    document.getElementById("safety").innerHTML =
        food.safety;

    document.getElementById("resultSection")
        .scrollIntoView({
            behavior: "smooth"
        });

}

// ===============================
// LOGOUT
// ===============================

function logout(){

    if(confirm("Do you want to logout?")){

        window.location.href="homepage.html";

    }

}

// ===============================
// ENTER KEY SUPPORT
// ===============================

document.getElementById("foodInput")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        transformFood();

    }

});
// ==========================================
// SMART FOOD SEARCH
// ==========================================

function findFood(userInput){

    userInput = userInput.toLowerCase();

    // Exact Match
    if(foodDatabase[userInput]){
        return userInput;
    }

    // Partial Match
    for(let key in foodDatabase){

        if(userInput.includes(key)){
            return key;
        }

    }

    // Keywords

    if(userInput.includes("biryani")) return "biryani";
    if(userInput.includes("pizza")) return "pizza";
    if(userInput.includes("burger")) return "burger";
    if(userInput.includes("idli")) return "idli";
    if(userInput.includes("dosa")) return "dosa";
    if(userInput.includes("rice")) return "rice";
    if(userInput.includes("bread")) return "bread";
    if(userInput.includes("pasta")) return "pasta";
    if(userInput.includes("noodle")) return "noodles";
    if(userInput.includes("cake")) return "cake";
    if(userInput.includes("milk")) return "milk";
    if(userInput.includes("egg")) return "egg";
    if(userInput.includes("chicken")) return "chicken";
    if(userInput.includes("fish")) return "fish";
    if(userInput.includes("paneer")) return "paneer";
    if(userInput.includes("sandwich")) return "sandwich";
    if(userInput.includes("chapati")) return "chapati";
    if(userInput.includes("pongal")) return "pongal";
    if(userInput.includes("upma")) return "upma";
    if(userInput.includes("momos")) return "momos";
    if(userInput.includes("sushi")) return "sushi";
    if(userInput.includes("fruit")) return "fruits";
    if(userInput.includes("cookie")) return "cookies";
    if(userInput.includes("ice")) return "ice cream";

    return null;

}
// =======================================
// AUTO FOOD SUGGESTIONS
// =======================================

const allFoods = Object.keys(foodDatabase);

const inputBox = document.getElementById("foodInput");

// Create suggestion box
const suggestionBox = document.createElement("div");
suggestionBox.id = "suggestionBox";
suggestionBox.style.background = "#fff";
suggestionBox.style.border = "1px solid #ccc";
suggestionBox.style.maxWidth = "420px";
suggestionBox.style.margin = "0 auto";
suggestionBox.style.borderRadius = "8px";
suggestionBox.style.display = "none";
suggestionBox.style.position = "relative";
suggestionBox.style.zIndex = "1000";

inputBox.parentNode.appendChild(suggestionBox);

inputBox.addEventListener("input", function () {

    const value = this.value.toLowerCase().trim();

    suggestionBox.innerHTML = "";

    if (value === "") {
        suggestionBox.style.display = "none";
        return;
    }

    const matchedFoods = allFoods.filter(food =>
        food.includes(value)
    );

    if (matchedFoods.length === 0) {
        suggestionBox.style.display = "none";
        return;
    }

    suggestionBox.style.display = "block";

    matchedFoods.forEach(food => {

        const item = document.createElement("div");

        item.innerHTML = "🍽 " + food;

        item.style.padding = "10px";
        item.style.cursor = "pointer";
        item.style.borderBottom = "1px solid #eee";

        item.addEventListener("click", function () {

            inputBox.value = food;

            suggestionBox.style.display = "none";

            transformFood();

        });

        item.addEventListener("mouseover", function () {
            item.style.background = "#e8f5e9";
        });

        item.addEventListener("mouseout", function () {
            item.style.background = "#fff";
        });

        suggestionBox.appendChild(item);

    });

});

// Hide suggestions when clicked outside

document.addEventListener("click", function(e){

    if(e.target !== inputBox){

        suggestionBox.style.display = "none";

    }

});
// ===========================
// FOOD EXPIRY CHECKER
// ===========================

function checkExpiry(){

    const expiry=document.getElementById("expiryDate").value;

    if(expiry===""){

        alert("Please select expiry date.");

        return;

    }

    const today=new Date();

    const expDate=new Date(expiry);

    const diff=Math.ceil((expDate-today)/(1000*60*60*24));

    const result=document.getElementById("expiryResult");

    if(diff<0){

        result.innerHTML="🔴 Expired Food";

        result.style.color="red";

    }

    else if(diff<=2){

        result.innerHTML="🟡 Near Expiry ("+diff+" day(s) left)";

        result.style.color="orange";

    }

    else{

        result.innerHTML="🟢 Fresh Food ("+diff+" day(s) left)";

        result.style.color="green";

    }

}
// ===============================
// DONATION RECOMMENDATION
// ===============================

function recommendFood(){

    const expiry=document.getElementById("expiryDate").value;

    if(expiry===""){

        alert("Please select expiry date first.");

        return;

    }

    const today=new Date();

    const exp=new Date(expiry);

    const days=Math.ceil((exp-today)/(1000*60*60*24));

    const result=document.getElementById("recommendation");

    if(days>5){

        result.innerHTML=
        "🟢 Suitable for Human Consumption & Donation";

        result.style.color="green";

    }

    else if(days>=1){

        result.innerHTML=
        "🟡 Donate Immediately to Avoid Food Waste";

        result.style.color="orange";

    }

    else{

        result.innerHTML=
        "🔴 Not Suitable for Human Consumption.<br>♻️ Convert into Compost or Safe Animal Feed (if appropriate).";

        result.style.color="red";

    }

}