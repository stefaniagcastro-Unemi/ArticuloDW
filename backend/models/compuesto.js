const mongoose = require('mongoose')

const CompuestoSchema = new mongoose.Schema({
  nombre: String,
  formula: String,
  peso_molecular: Number,
  logP: Number,
  donadores_H: Number,
  aceptores_H: Number,
  rotatable_bonds: Number,
  organismo: String,
  pubchem_cid: String,
  pmids: String,
  actividad_biologica: String,
  creadoPor: {
  $exists: true,
  type: mongoose.Schema.Types.ObjectId,
  ref: "Usuario"
}
});

module.exports = mongoose.model('Compound', CompuestoSchema)