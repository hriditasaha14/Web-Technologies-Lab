const addBtn = document.getElementById("addBtn");

const table = document.getElementById("studentTable");



addBtn.addEventListener("click", function(){


    const name = document.getElementById("name").value;

    const roll = document.getElementById("roll").value;

    const department = document.getElementById("department").value;



    if(name == "" || roll == "" || department == ""){

        alert("Please fill all fields");

        return;

    }



    const row = document.createElement("tr");



    const nameTd = document.createElement("td");

    const rollTd = document.createElement("td");

    const departmentTd = document.createElement("td");

    const actionTd = document.createElement("td");



    nameTd.innerText = name;

    rollTd.innerText = roll;

    departmentTd.innerText = department;



    const deleteBtn = document.createElement("button");


    deleteBtn.innerText = "Delete";



    deleteBtn.addEventListener("click", function(){


        row.remove();


    });



    actionTd.appendChild(deleteBtn);



    row.appendChild(nameTd);

    row.appendChild(rollTd);

    row.appendChild(departmentTd);

    row.appendChild(actionTd);



    table.appendChild(row);



});