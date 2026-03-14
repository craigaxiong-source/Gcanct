
document.getElementById("teamForm").addEventListener("submit",async function(e){

 e.preventDefault();

 const team_name=document.getElementById("teamName").value;
 const manager_name=document.getElementById("managerName").value;
 const auction_money=document.getElementById("teamMoney").value;

 await fetch("/api/teams",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({team_name,manager_name,auction_money})
 });

 alert("Team Saved");

});
