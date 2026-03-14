
document.getElementById("playerForm").addEventListener("submit",async function(e){

 e.preventDefault();

 const player_number=document.getElementById("number").value;
 const player_name=document.getElementById("name").value;
 const category=document.getElementById("category").value;
 const role=document.getElementById("role").value;
 const base_price=document.getElementById("price").value;

 await fetch("/api/players",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({player_number,player_name,category,role,base_price})
 });

 alert("Player Saved");

});
