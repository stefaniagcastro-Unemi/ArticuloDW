const Usuario = require("../models/Usuario");
const generarToken = require("../utils/generarToken");

const registrarUsuario = async (req, res) => {
  const { nombres, apellidos, correo, telefono, username, password } = req.body;

  const existe = await Usuario.findOne({ $or: [{ correo }, { username }] });
  if (existe) {
    return res.status(400).json({ error: "El correo o nombre de usuario ya están registrados" });
  }

  const nuevoUsuario = new Usuario({ nombres, apellidos, correo, telefono, username, password });
  await nuevoUsuario.save();

  const token = generarToken(nuevoUsuario);
  res.status(201).json({ mensaje: "Usuario registrado", token });
};

const loginUsuario = async (req, res) => {
  const { correo, password } = req.body;

  const usuario = await Usuario.findOne({ correo }).select("+password");
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  const valido = await usuario.compararContrasena(password);
  if (!valido) return res.status(401).json({ error: "Contraseña incorrecta" });

  const token = generarToken(usuario);
  res.json({ mensaje: "Login exitoso", token });
};

const logoutUsuario = (req, res) => {
  res.json({ mensaje: "Sesión cerrada (token eliminado en frontend)" });
};

module.exports = {
  registrarUsuario,
  loginUsuario,
  logoutUsuario
};
