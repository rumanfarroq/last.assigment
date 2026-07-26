


// Exercise 1 - Multiplication Table

function showTable() {

    let number = Number(document.getElementById("tableNumber").value);
    let times = Number(document.getElementById("tableTimes").value);

    let output = "";

    for (let i = 1; i <= times; i++) {

        output += number + " x " + i + " = " + (number * i) + "<br>";

    }

    document.getElementById("tableResult").innerHTML = output;

}









// Exercise 2
function showEven(){

    let number = Number(document.getElementById("evenInput").value);

    let output = "";

    for(let i=1; i<=number; i++){

        if(i % 2 == 0){
            output += i + " ";
        }

    }

    document.getElementById("evenResult").innerHTML = output;

}



// Exercise 3
function countDown(){

    let number = Number(document.getElementById("countInput").value);

    let output = "";

    for(let i=number; i>=1; i--){

        output += i + "<br>";

    }

    document.getElementById("countResult").innerHTML = output;

}



// Exercise 4
function findSum(){

    let number = Number(document.getElementById("sumInput").value);

    let sum = 0;

    for(let i=1; i<=number; i++){

        sum += i;

    }

    document.getElementById("sumResult").innerHTML = "Sum = " + sum;

}



// Exercise 5
function showPattern(){

    let number = Number(document.getElementById("patternInput").value);

    let output = "";

    for(let i=1; i<=number; i++){

        for(let j=1; j<=i; j++){

            output += j;

        }

        output += "<br>";

    }

    document.getElementById("patternResult").innerHTML = output;

}