// ==========================
// Question 1
// ==========================

let cities = ["Karachi","Lahore","Islamabad","Peshawar","Quetta"];

cities.push("Multan");
cities.push("Hyderabad");

document.getElementById("q1").innerHTML =
"<b>Updated Cities:</b><br>" + cities.join(", ");


// ==========================
// Question 2
// ==========================

let foods = ["Biryani","Pizza","Burger","Fries","Pasta","Samosa"];

foods.pop();

document.getElementById("q2").innerHTML =
"<b>Updated Foods:</b><br>" + foods.join(", ");


// ==========================
// Question 3
// ==========================

let colors = ["Red","Blue","Green","Yellow","Black"];

colors.shift();

let output3 = "";

for(let i=0;i<colors.length;i++){

output3 += colors[i] + "<br>";

}

document.getElementById("q3").innerHTML = output3;


// ==========================
// Question 4
// ==========================

let languages = ["JavaScript","Python","Java","C++","PHP"];

languages.unshift("CSS");
languages.unshift("HTML");

document.getElementById("q4").innerHTML =
"<b>Updated Languages:</b><br>" + languages.join(", ");


// ==========================
// Question 5
// ==========================

let fruits = [
"Apple",
"Banana",
"Mango",
"Orange",
"Grapes",
"Peach",
"Cherry",
"Watermelon"
];

let copied = fruits.slice(2,6);

document.getElementById("q5").innerHTML =
"<b>Original Array:</b><br>" +
fruits.join(", ") +
"<br><br>" +
"<b>Copied Array:</b><br>" +
copied.join(", ");