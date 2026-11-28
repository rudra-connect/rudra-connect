// Optional minimal static server for local preview. Not a production WhatsApp backend.
const express=require("express");
const path=require("path");
const app=express();
app.use(express.static(__dirname));
app.get("/health",(req,res)=>res.json({ok:true,app:"RUDRA CONNECT",mode:"demo"}));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`RUDRA CONNECT demo running on ${port}`));
