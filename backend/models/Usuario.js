const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const UsuarioSchema = new mongoose.Schema({
  nombres: {
    type: String,
    required: [true, "Los nombres son obligatorios"],
    minlength: [3, "Los nombres deben tener al menos 3 caracteres"]
  },
  apellidos: {
    type: String,
    required: [true, "Los apellidos son obligatorios"],
    minlength: [3, "Los apellidos deben tener al menos 3 caracteres"]
  },
  correo: {
    type: String,
    required: [true, "El correo es obligatorio"],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, "Debe ser un correo válido"]
  },
  telefono: {
    type: String,
    required: [true, "El número de teléfono es obligatorio"],
    validate: {
      validator: function (v) {
        return /^[0-9]{7,15}$/.test(v); 
      },
      message: props => `${props.value} no es un número de teléfono válido`
    }
  },
  username: {
    type: String,
    required: [true, "El nombre de usuario es obligatorio"],
    unique: true,
    minlength: [4, "El nombre de usuario debe tener al menos 4 caracteres"]
  },
  password: {
    type: String,
    required: [true, "La contraseña es obligatoria"],
    minlength: [6, "La contraseña debe tener al menos 6 caracteres"],
    select: false
  }
});


UsuarioSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


UsuarioSchema.methods.compararContrasena = async function (passwordIngresada) {
  return await bcrypt.compare(passwordIngresada, this.password);
};

module.exports = mongoose.model("Usuario", UsuarioSchema);
