// Array
let shoppingList = ["Milk", "Bread", "Eggs", "Rice", "Sugar"];

// Elements
let list = document.getElementById("list");
let total = document.getElementById("total");
let input = document.getElementById("itemInput");
let button = document.getElementById("addBtn");

// Function to Display Items
function showItems() {

    list.innerHTML = "";

    for(let i = 0; i < shoppingList.length; i++) {

        list.innerHTML += `
            <div class="item">
                ${shoppingList[i]}
            </div>
        `;
    }

    total.innerHTML = "Total Items: " + shoppingList.length;
}

// Button Click
button.addEventListener("click", function(){

    let newItem = input.value.trim();

    if(newItem !== ""){

        shoppingList.push(newItem);

        showItems();

        input.value = "";
    }

});

// First Time Show
showItems();