const jwt = require("jsonwebtoken");

const generarToken = (usuario) => {
  return jwt.sign(
    {
      id: usuario._id,
      username: usuario.username,
      correo: usuario.correo
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

module.exports = generarToken;
