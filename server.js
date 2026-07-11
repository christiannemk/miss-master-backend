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


// Test du serveur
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
      phone,
      redirectUrl
    } = req.body;


    const amount = Number(qty) * 100;


    // Appel API HR-Skills
    const response = await axios.post(
      process.env.HR_SKILLS_API_URL,
      {
        amount,
        phone,
        description: `Vote ${candidateId}`,
        redirectUrl
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HR_SKILLS_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );


    res.json({
      link: response.data.link
    });


  } catch (error) {

    console.error(
      error.response?.data || error.message
    );


    res.status(500).json({
      message: "Erreur création paiement"
    });

  }

});


// Port serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Serveur lancé sur le port ${PORT}`
  );
});

 
