let itemLists = [];
let onlinePeople;

document.addEventListener("DOMContentLoaded", function(){
  writeInsertedItemsList();
  onlinePeople = Math.floor(Math.random() * 100) + Math.floor(Math.random() * 1000);
  document.getElementById("online-people").innerHTML = "online people: " + onlinePeople;
});

// BUTTONS

function addItemButtonClicked() {
  item = document.getElementById("input-text-item").value;
  if (item != "") {
    fetchDatafromLocalStorage();
    itemLists.push(item);
    localStorage.setItem("itemLists", JSON.stringify(itemLists));
    document.getElementById("input-text-item").value = "";
    writeInsertedItemsList();
  }
}

function clearItemButtonClicked() {
  localStorage.clear();
  writeInsertedItemsList();
  clearExtractedItem();
}

function extractItemButtonClicked() {
  fetchDatafromLocalStorage();
  if (itemLists.length == 0) {
    clearExtractedItem();
    return;
  }
  let randomItem = itemLists[Math.floor(Math.random() * itemLists.length)];
  document.getElementById("extracted-item").innerHTML = randomItem;
}

// END BUTTONS

function writeInsertedItemsList(){
  fetchDatafromLocalStorage();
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

function fetchDatafromLocalStorage() {
  itemLists = JSON.parse(localStorage.getItem("itemLists")) || [];
}

function clearExtractedItem() {
  document.getElementById("extracted-item").innerHTML = "-";
}

/* 
  TODO : 
  - when click enter hey execute add function
  - when extracted item delete from list if checkbox "automatically delete extracted item"
  - delete item button near item to delete only one particular item
*/