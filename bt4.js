let emailInput = document.getElementById("emailInput");
let result = document.getElementById("result");
let button = document.getElementById("checkBtn");

button.addEventListener("click", function(){

    let email = emailInput.value.trim();

    if(email.includes("@") && (email.endsWith(".com") || email.endsWith(".vn"))){

        result.textContent = "email hợp lệ!";
        result.className = "valid";

    }else{

        result.textContent = "email không hợp lệ!";
        result.className = "invalid";

    }

});