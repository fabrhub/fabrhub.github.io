const underConstruction = false;
if (underConstruction){
  document.getElementsByClassName("splash")[0].style.display = "none";
  document.getElementsByClassName("under-construction")[0].style.display = "flex";
}

/*
function copyToClipboard() {
  // TODO: not working
  navigator.clipboard.writeText(window.location.href);
  const tooltip = document.getElementById("copy-link-tooltip");
  tooltip.innerHTML = "Link Copied"
  setTimeout(function(){
    tooltip.innerHTML = "Copy Link to Clipboard"
  }, 3000 );
}
*/
