const express = require("express");

const router = express.Router();

//TODO: importar la ruta

const authRoutes = require ("./authRoutes");
const usuariosRoutes = require('./usuarioRoutes.js')

router.use("/auth",authRoutes);
router.use("/users", usuariosRoutes);


module.exports= router;