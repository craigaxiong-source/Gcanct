
const db = require("./db");

export default function handler(req,res){

 const {player_id,team_id,price}=req.body;

 db.query("INSERT INTO auction(player_id,team_id,sold_price) VALUES(?,?,?)",
 [player_id,team_id,price]);

 db.query("UPDATE players SET status='sold' WHERE id=?",[player_id]);

 db.query("UPDATE teams SET auction_money=auction_money-? WHERE id=?",
 [price,team_id]);

 res.json({message:"Player Sold"});

}
