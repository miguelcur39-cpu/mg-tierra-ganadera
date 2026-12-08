
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS ARTÍCULOS
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM articulos", (error, resultados) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);
    });
});

// REGISTRAR UN ARTÍCULO
router.post("/", (req, res) => {
    const { nombre, precio, idfabricante } = req.body;

    const sql = `
        INSERT INTO articulos (nombre, precio, idfabricante)
        VALUES (?, ?, ?)
    `;

    conexion.query(sql, [nombre, precio, idfabricante], (error, resultado) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Artículo registrado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR UN ARTÍCULO
router.put("/:id", (req, res) => {
    const { nombre, precio, idfabricante } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE articulos
        SET nombre = ?, precio = ?, idfabricante = ?
        WHERE idarticulo = ?
    `;

    conexion.query(
        sql,
        [nombre, precio, idfabricante, id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Artículo actualizado correctamente"
            });
        }
    );
});

// ELIMINAR UN ARTÍCULO
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM articulos WHERE idarticulo = ?",
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Artículo eliminado correctamente"
            });
        }
    );
});

module.exports = router;
