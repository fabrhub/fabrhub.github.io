let itemLists = [];

document.addEventListener("DOMContentLoaded", function(){
  itemLists = JSON.parse(localStorage.getItem("itemLists")) || [];
  writeInsertedItemsList();
});

function addItemButtonClicked() {
  item = document.getElementById("input-text-item").value;
  if (item != "") {
    itemLists = JSON.parse(localStorage.getItem("itemLists")) || [];
    itemLists.push(item);
    localStorage.setItem("itemLists", JSON.stringify(itemLists));
    document.getElementById("input-text-item").value = "";
    writeInsertedItemsList();
  }
}

function clearItemButtonClicked() {
  localStorage.clear();
  writeInsertedItemsList();
}

function extractItem() {
  itemLists = JSON.parse(localStorage.getItem("itemLists")) || [];
  if (itemLists.length == 0) {
    document.getElementById("extracted-item").innerHTML = "-";
    return;
  }
  let randomItem = itemLists[Math.floor(Math.random() * itemLists.length)];
  document.getElementById("extracted-item").innerHTML = randomItem;
}

function writeInsertedItemsList(){
  itemLists = JSON.parse(localStorage.getItem("itemLists")) || [];
  document.getElementById("output-ul").innerHTML = "";
  if (itemLists.length > 0) {
    for (let i = 0; i < itemLists.length; i++) {
      let item = itemLists[i];
      let itemLi = document.createElement("li");
      itemLi.innerHTML = item;
      document.getElementById("output-ul").appendChild(itemLi);
    }
  }
}