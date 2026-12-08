const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const certificado = fs.readFileSync(
    path.join(__dirname, "..", "certs", "ca.pem")
);

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    ssl: {
        ca: certificado
    }
});

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:", error.message);
        return;
    }

    console.log("¡Conexión a Aiven MySQL establecida correctamente!");
});

module.exports = conexion;
