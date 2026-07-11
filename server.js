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


// Test serveur
app.get("/", (req, res) => {
  res.send("Backend Miss & Master opérationnel !");
});


// ======================================================
// Création paiement HR-Skills Pay
// ======================================================

app.post("/createHRSkillsPayment", async (req, res) => {

  try {

    const {
      candidateId,
      qty,
      phone
    } = req.body;


    const amount = Number(qty) * 100;


    console.log("Paiement demandé :", req.body);


    // ==========================================
    // 1 - Obtenir le Transaction Token
    // ==========================================

    const tokenResponse = await axios.post(
      "https://api.hrskills-pay.com/v1/auth/transaction-token",
      {
        secret_key: process.env.HR_SKILLS_SECRET
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );


    const transactionToken = tokenResponse.data.token;


    console.log("Transaction token reçu");


    // ==========================================
    // 2 - Création du paiement Mobile Money
    // ==========================================

    const paymentResponse = await axios.post(

      process.env.HR_SKILLS_API_URL,

      {
        operator: "mtn",
        country: "CM",
        phone_number: "237" + phone,
        amount: amount,
        currency: "XAF",
        description: `Vote ${candidateId}`
      },

      {
        headers: {

          Authorization:
          `Bearer ${process.env.HR_SKILLS_API_KEY}`,

          "X-Transaction-Token":
          transactionToken,

          "Content-Type":
          "application/json"

        }
      }

    );


    console.log(
      "Réponse HR Skills :",
      paymentResponse.data
    );


    res.json(paymentResponse.data);


  } catch (error) {


    console.log(
      "ERREUR HR SKILLS :",
      error.response?.data || error.message
    );


    res.status(500).json({

      message: "Erreur création paiement",

      error:
      error.response?.data || error.message

    });


  }

});



// Port Render

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {

  console.log(
    `Serveur lancé sur le port ${PORT}`
  );

});
