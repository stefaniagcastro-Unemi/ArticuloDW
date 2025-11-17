require("dotenv").config();
const express = require("express");
const cors = require("cors");
const conectarDB = require("./config/db");
const compuestoRutas = require("./routes/compuesto.routes");
const authRutas = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

conectarDB();

app.use("/compuestos", compuestoRutas);
app.use("/auth", authRutas);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
