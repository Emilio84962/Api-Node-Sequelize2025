const express = require("express");
const router = express.Router();
const {getUsuariosList, getUsuarioById, createUsuario, updateUsuario, deleteUsuario} = require ("./../controllers/usuariosController.js");
const authMiddleware = require("./../middlewares/authMiddleware.js");



router.get('/', authMiddleware, getUsuariosList);
router.get('/:id', authMiddleware, getUsuarioById);
router.post('/', authMiddleware, createUsuario);
router.put('/:id', authMiddleware, updateUsuario);
router.delete("/:id", authMiddleware, deleteUsuario);


module.exports = router;