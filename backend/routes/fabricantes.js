
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS FABRICANTES
router.get("/", (req, res) => {
    conexion.query(
        "SELECT * FROM fabricantes",
        (error, resultados) => {
            if (error) {
                console.error("Error al consultar fabricantes:", error);
                return res.status(500).json({
                    mensaje: "Error al consultar fabricantes"
                });
            }

            res.json(resultados);
        }
    );
});

// REGISTRAR UN FABRICANTE
router.post("/", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;

    if (!nombre || !pais || !fecha_fundacion) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const sql = `
        INSERT INTO fabricantes
        (nombre, pais, fecha_fundacion)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre.trim(), pais.trim(), fecha_fundacion],
        (error, resultado) => {
            if (error) {
                console.error("ERROR AL REGISTRAR FABRICANTE:", error);
                return res.status(500).json({
                    mensaje: "No se pudo registrar el fabricante"
                });
            }

            res.status(201).json({
                mensaje: "Fabricante registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR UN FABRICANTE
router.put("/:id", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;
    const { id } = req.params;

    if (!nombre || !pais || !fecha_fundacion) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const sql = `
        UPDATE fabricantes
        SET nombre = ?, pais = ?, fecha_fundacion = ?
        WHERE idfabricante = ?
    `;

    conexion.query(
        sql,
        [nombre.trim(), pais.trim(), fecha_fundacion, id],
        (error, resultado) => {
            if (error) {
                console.error("ERROR AL ACTUALIZAR FABRICANTE:", error);
                return res.status(500).json({
                    mensaje: "No se pudo actualizar el fabricante"
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró el fabricante"
                });
            }

            res.json({
                mensaje: "Fabricante actualizado correctamente"
            });
        }
    );
});

// ELIMINAR UN FABRICANTE
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM fabricantes WHERE idfabricante = ?",
        [id],
        (error, resultado) => {
            if (error) {
                console.error("ERROR AL ELIMINAR FABRICANTE:", error);
                return res.status(500).json({
                    mensaje: "No se pudo eliminar. Puede tener artículos relacionados."
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró el fabricante"
                });
            }

            res.json({
                mensaje: "Fabricante eliminado correctamente"
            });
        }
    );
});

module.exports = router;
