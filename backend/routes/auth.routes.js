const express = require("express");
const router = express.Router();
const {
  registrarUsuario,
  loginUsuario,
  logoutUsuario
} = require("../controllers/Auth.controller");

router.post("/registro", registrarUsuario);
router.post("/login", loginUsuario);
router.post("/logout", logoutUsuario);

module.exports = router;
