import express from "express";
import cors from "cors";
import { pool } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// REGISTRAR USUARIO
// =====================
app.post("/usuarios", async (req, res) => {
  try {
    const { cedula, nombre, clave } = req.body;

    if (!cedula || !nombre || !clave) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    const query = `
      INSERT INTO usuarios (cedula, nombre, clave)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const result = await pool.query(query, [cedula, nombre, clave]);
    res.json({ msg: "Usuario registrado", data: result.rows[0] });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =====================
// CONSULTAR POR ID
// =====================
app.get("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM usuarios WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    res.json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// =====================
// EDITAR USUARIO
// =====================
app.put("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { cedula, nombre, clave } = req.body;

    if (!cedula || !nombre || !clave) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    const query = `
      UPDATE usuarios 
      SET cedula = $1, nombre = $2, clave = $3
      WHERE id = $4
      RETURNING *;
    `;

    const result = await pool.query(query, [cedula, nombre, clave, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    res.json({ msg: "Usuario actualizado", data: result.rows[0] });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// =====================
// ELIMINAR USUARIO
// =====================
app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM usuarios WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    res.json({ msg: "Usuario eliminado", data: result.rows[0] });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// =====================
// CONSULTAR TODOS LOS USUARIOS
// =====================
app.get("/usuarios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM usuarios ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// =====================
// REGISTRAR MATERIA
// =====================
app.post("/materias", async (req, res) => {
  try {
    const { nombre } = req.body;

    if (!nombre) {
      return res.status(400).json({ msg: "El nombre es obligatorio" });
    }

    const result = await pool.query(
      "INSERT INTO materia (nombre) VALUES ($1) RETURNING *",
      [nombre]
    );

    res.json({ msg: "Materia registrada", data: result.rows[0] });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// =====================
// CONSULTAR MATERIAS
// =====================
app.get("/materias", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM materia ORDER BY codigo");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// SERVIDOR
app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));