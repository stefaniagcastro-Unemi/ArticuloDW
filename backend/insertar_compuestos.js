const mongoose = require('mongoose');
const Compound = require('./models/compuesto.js');
const fs = require('fs');

mongoose.connect('mongodb://localhost:27017/mydb')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error(err));

async function insertarCompuestos() {
  try {
    const data = JSON.parse(fs.readFileSync('./compuestos.json', 'utf-8'));

    await Compound.insertMany(data);

    console.log("✔ Se insertaron los compuestos correctamente");
    process.exit();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

insertarCompuestos();
