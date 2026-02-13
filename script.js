function goCard(){
  const name = document.getElementById("nameInput").value;
  if(name===""){
    alert("Name likho 😅");
    return;
  }
  window.location.href = "card.html?name=" + encodeURIComponent(name);
}
