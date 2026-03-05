let input = document.getElementById("subjectInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("subjectList");

button.addEventListener("click", function(){

    let subject = input.value.trim();

    if(subject === ""){
        alert("tên môn học không được để trống!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = subject;

    list.appendChild(li);

    input.value = "";

});