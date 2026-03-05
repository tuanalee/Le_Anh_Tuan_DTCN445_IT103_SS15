let text = document.getElementById("text");
let size = 20;

document.getElementById("increase").addEventListener("click", function(){
    size += 2;
    text.style.fontSize = size + "px";
});

document.getElementById("decrease").addEventListener("click", function(){
    size -= 2;
    text.style.fontSize = size + "px";
});