// ======================================================
// MISS & MASTER FONAKEUKEU
// Backend Node.js - Connexion HR-Skills Pay
// ======================================================

const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

console.log("URL HR:", process.env.HR_SKILLS_API_URL);

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res)=>{
  res.send("Backend Miss & Master opérationnel !");
});


// Création paiement HR-Skills
app.post("/createHRSkillsPayment", async (req,res)=>{

try {

const {
 candidateId,
 qty,
 phone
}=req.body;


const amount = Number(qty) * 100;


// 1 - Obtenir le transaction token

const tokenResponse = await axios.post(
"https://api.hrskills-pay.com/v1/auth/transaction-token",
{
  secret_key: process.env.HR_SKILLS_SECRET
},
{
headers:{
"Content-Type":"application/json"
}
}
);


const transactionToken =
tokenResponse.data.token;


// 2 - Création du paiement

const paymentResponse = await axios.post(

process.env.HR_SKILLS_API_URL,

{
operator:"mtn",
country:"CM",
phone_number:phone,
amount,
currency:"XAF",
description:`Vote ${candidateId}`
},

{
headers:{
Authorization:`Bearer ${process.env.HR_SKILLS_API_KEY}`,
"X-Transaction-Token":transactionToken,
"Content-Type":"application/json"
}
}

);


res.json(paymentResponse.data);


}

catch(error){

console.log(
error.response?.data || error.message
);


res.status(500).json({
message:"Erreur création paiement",
error:error.response?.data
});

}

});



const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
console.log(`Serveur lancé sur le port ${PORT}`);
});

 
