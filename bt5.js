let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

    let task = input.value.trim();

    if(task === ""){
        alert("Nhiệm vụ không được để trống!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function(){

        if(confirm("Bạn có chắc muốn xóa nhiệm vụ này không?")){
            li.remove();
        }

    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
});