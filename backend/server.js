const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conexion = require("./config/db");

// Importar rutas
const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("Backend de la tienda funcionando correctamente");
});

// Rutas de la API
app.use("/fabricantes", fabricantesRoutes);
app.use("/articulos", articulosRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});