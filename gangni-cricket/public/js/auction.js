
function callPlayer(){

fetch("/api/players")
.then(res=>res.json())
.then(players=>{

let p=players[Math.floor(Math.random()*players.length)]

document.getElementById("player").innerHTML=
`<h2>${p.player_name}</h2>
<p>Category: ${p.category}</p>
<p>Role: ${p.role}</p>
<p>Base Price: ${p.base_price}</p>`

})

}
