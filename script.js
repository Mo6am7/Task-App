const inputBox = document.getElementById("input-box");
const ListContainer = document.getElementById("list-container");

function AddTask() {
  if (inputBox.value.trim() === "") {
    alert("You must write something!");
  } else {
    ListContainer.innerHTML += `
      <li><span>${inputBox.value}</span> <span class="exit"><i class="fa-solid fa-xmark"></i></span></li>
    `;
    inputBox.value = "";
    SaveData();
  }
}

ListContainer.addEventListener("click", function (e) {
  if (e.target.closest(".exit")) {
    e.target.closest("li").remove();
    SaveData();
  }
  else if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    SaveData();
  }
});

function SaveData() {
  localStorage.setItem("data", ListContainer.innerHTML);
}

function showTask() {
  ListContainer.innerHTML = localStorage.getItem("data");
}

showTask();

inputBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    AddTask();
  }
});
