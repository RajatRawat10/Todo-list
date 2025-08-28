const inputBox = document.getElementById("input-box")
const listContainer = document.getElementById("list-container")

function addtask() {
    if (inputBox.value === "") {
        alert("Please enter valid Todo")  //alert when the input is blank
    }
    else {
        let li = document.createElement("li");  // 
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        //this is we are adding the cross icon
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"
        li.appendChild(span)
    }
    inputBox.value = ""
    saveData() //calling this function to save data everytime
}


listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked")
        saveData()
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData()
    }
});


//using localstorage to save the todos
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}
//for get data
function getData() {
    listContainer.innerHTML = localStorage.getItem("data");
}
getData(); 