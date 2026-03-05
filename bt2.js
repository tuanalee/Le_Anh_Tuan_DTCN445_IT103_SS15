let count = 0;

let button = document.getElementById("btn");
let display = document.getElementById("count");

button.addEventListener("click", function(){

    count++;

    display.textContent = count;

});