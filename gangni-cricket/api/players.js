
const db = require("./db");

export default function handler(req,res){

 if(req.method==="GET"){
  db.query("SELECT * FROM players",(err,result)=>{
   if(err) res.status(500).json(err);
   else res.json(result);
  });
 }

 if(req.method==="POST"){
  const {player_number,player_name,category,role,base_price}=req.body;

  db.query(
   "INSERT INTO players(player_number,player_name,category,role,base_price,status) VALUES(?,?,?,?,?,'available')",
   [player_number,player_name,category,role,base_price],
   (err)=>{
     if(err) res.status(500).json(err);
     else res.json({message:"Player Added"});
   }
  );
 }

}
