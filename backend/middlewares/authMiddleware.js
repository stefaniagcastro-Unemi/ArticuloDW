const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");

const protegerRuta = async (req, res, next) => {
  let token;

  
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decodificado = jwt.verify(token, process.env.JWT_SECRET);

      const usuario = await Usuario.findById(decodificado.id).select("-password");
      if (!usuario) return res.status(401).json({ error: "Usuario no encontrado" });

      req.usuario = usuario; 
      next();

    } catch (error) {
      return res.status(401).json({ error: "Token inválido o expirado" });
    }
  }

  if (!token) {
    return res.status(401).json({ error: "No se proporcionó un token" });
  }
};

module.exports = protegerRuta;
