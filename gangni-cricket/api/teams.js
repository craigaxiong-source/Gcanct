
const db = require("./db");

export default function handler(req,res){

 if(req.method==="GET"){
  db.query("SELECT * FROM teams",(err,result)=>{
   if(err) res.status(500).json(err);
   else res.json(result);
  });
 }

 if(req.method==="POST"){
  const {team_name,manager_name,auction_money}=req.body;

  db.query(
   "INSERT INTO teams(team_name,manager_name,auction_money) VALUES(?,?,?)",
   [team_name,manager_name,auction_money],
   (err)=>{
     if(err) res.status(500).json(err);
     else res.json({message:"Team Added"});
   }
  );
 }

}
