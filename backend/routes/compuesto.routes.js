const express = require("express");
const router = express.Router();
const protegerRuta = require("../middlewares/authMiddleware");

const {
  ObtenerCompuestos,
  ObtenerCompuestoById,
  BuscarCompuesto,
  compararCompuestos,
  mezclarCompuestos,
  filterByPeso,
  filterByOrganismo,
  filterByActividad,
  obtenerMisMezclas,
  eliminarMezcla,
} = require("../controllers/Compuesto.controller");

router.get("/", ObtenerCompuestos);
router.get("/buscar", BuscarCompuesto);
router.get("/comparar", compararCompuestos); 
router.post("/mezclar", protegerRuta, mezclarCompuestos);
router.get("/peso/mayor-a/:valor", filterByPeso);
router.get("/organismo/:nombre", filterByOrganismo);
router.get("/actividad/:clave", filterByActividad);
router.get("/mis-mezclas", protegerRuta, obtenerMisMezclas);
router.get("/:id", ObtenerCompuestoById);
router.delete("/mis-mezclas/:id", protegerRuta, eliminarMezcla);

module.exports = router;