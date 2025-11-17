const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/mydb');

    console.log(" Conectado a MongoDB");
  } catch (error) {
    console.error(" Error de conexión:", error);
    process.exit(1);
  }
};

module.exports = conectarDB;
