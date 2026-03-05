let buttons = document.querySelectorAll(".btn");

function randomColor(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return `rgb(${r},${g},${b})`;
}

buttons.forEach(function(btn){
    btn.addEventListener("click", function(){
        let box = btn.parentElement;
        box.style.backgroundColor = randomColor();
    });
});