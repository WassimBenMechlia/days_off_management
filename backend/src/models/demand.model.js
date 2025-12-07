const mongoose = require("mongoose");

const demandSchema = new mongoose.Schema(
  {
    nom: { type: String },
    prenom: { type: String },
    ddebut: { type: String },
    dfin: { type: String },
    nbr: { type: Number },
    type: { type: String },
    commentaire: { type: String },
    status: { type: String, default: "No reponse" },
    author: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Demand", demandSchema);
