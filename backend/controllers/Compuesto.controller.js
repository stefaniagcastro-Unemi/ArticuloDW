const Compuesto = require("../models/compuesto");
const mongoose = require('mongoose')

const ObtenerCompuestos = async (req, res) => {
  const data = await Compuesto.find().limit(100);
  console.log(data.length)
  res.json(data);
};

const ObtenerCompuestoById = async (req, res) => {
  const compuesto = await Compuesto.findById(req.params.id);
  res.json(compuesto);
};

const BuscarCompuesto = async (req, res) => {
  const q = req.query.nombre || "";
  const resultado = await Compuesto.find({ nombre: { $regex: q, $options: "i" } });
  res.json(resultado);
};


const filterByPeso = async (req, res) => {
  const valor = parseFloat(req.params.valor);
  const resultado = await Compuesto.find({ peso_molecular: { $gt: valor } });
  res.json(resultado);
};


const filterByOrganismo = async (req, res) => {
  const nombre = req.params.nombre;
  const resultado = await Compuesto.find({ organismo: { $regex: nombre, $options: "i" } });
  res.json(resultado);
};


const filterByActividad = async (req, res) => {
  const clave = req.params.clave;
  const resultado = await Compuesto.find({ actividad_biologica: { $regex: clave, $options: "i" } });
  res.json(resultado);
};


const mezclarCompuestos = async (req, res) => {
  const ids = req.body.ids;

  if (!Array.isArray(ids) || ids.length < 2) {
    return res.status(400).json({ error: "Se necesitan al menos 2 IDs para mezclar" });
  }

  const objectIds = ids.map(id => new mongoose.Types.ObjectId(id));
  const compuestos = await Compuesto.find({ _id: { $in: objectIds } });

  if (compuestos.length < 2) {
    return res.status(404).json({ error: "No se encontraron suficientes compuestos" });
  }

  const mezcla = {
    nombre: "Mezcla de Compuestos",
    formula: "Mezcla",
    peso_molecular: 0,
    logP: 0,
    donadores_H: 0,
    aceptores_H: 0,
    rotatable_bonds: 0,
    organismo: "Virtual",
    pubchem_cid: "N/A",
    pmids: "N/A",
    actividad_biologica: "Composición simulada",
    creadoPor: req.usuario._id,
  };

  for (const comp of compuestos) {
    mezcla.peso_molecular += comp.peso_molecular || 0;
    mezcla.logP += comp.logP || 0;
    mezcla.donadores_H += comp.donadores_H || 0;
    mezcla.aceptores_H += comp.aceptores_H || 0;
    mezcla.rotatable_bonds += comp.rotatable_bonds || 0;
  }

  const n = compuestos.length;
  for (let key of ["peso_molecular", "logP", "donadores_H", "aceptores_H", "rotatable_bonds"]) {
    mezcla[key] = parseFloat((mezcla[key] / n).toFixed(3));
  }

  const nuevaMezcla = new Compuesto(mezcla);
  const resultado = await nuevaMezcla.save();

  res.json({ mensaje: "Mezcla creada y guardada", mezcla: resultado });

};


const compararCompuestos = async (req, res) => {
  const ids = req.query.ids?.split(",") || [];

  if (ids.length < 2) {
    return res.status(400).json({ error: "Proporciona al menos 2 IDs para comparar" });
  }

  const objectIds = ids.map(id => new mongoose.Types.ObjectId(id));
  const compuestos = await Compuesto.find({ _id: { $in: objectIds } });

  res.json(compuestos);
};

const obtenerMisMezclas = async (req, res) => {
  const userId = req.usuario._id;

  const mezclas = await Compuesto.find({ creadoPor: userId });

  res.json(mezclas);
};

const eliminarMezcla = async (req, res) => {
  const userId = req.usuario._id;
  const mezclaId = req.params.id;

  const mezcla = await Compuesto.findOne({ _id: mezclaId, creadoPor: userId });
  if (!mezcla) {
    return res.status(404).json({ error: "Mezcla no encontrada o no autorizada" });
  }

  await mezcla.deleteOne();
  res.json({ mensaje: "Mezcla eliminada correctamente" });
};


module.exports = {
  ObtenerCompuestos,
  ObtenerCompuestoById,
  BuscarCompuesto,
  mezclarCompuestos,
  compararCompuestos,
  filterByPeso,
  filterByActividad,
  filterByOrganismo,
  obtenerMisMezclas,
  eliminarMezcla,
};
