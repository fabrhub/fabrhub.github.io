let itemLists = [];

function addItemButtonClicked() {
  item = document.getElementById("input-text-item").value;
  if (item != "") {
    itemLists.push(item);
    document.getElementById("input-text-item").value = "";
    localStorage.setItem("itemLists", JSON.stringify(itemLists));
  }
}

function clearItemButtonClicked() {
  itemLists = [];
  localStorage.clear();
}

function extractItem(){
  console.log("extract item");
}