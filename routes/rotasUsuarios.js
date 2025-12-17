
const { Router } = require('express');
const { verificaJWT } = require('../controllers/segurancaController');
const { getUsuario, getUsuarioPorEmail, addUsuario, updateUsuario, deleteUsuario} = require('../controllers/segurancaController');

const rotasUsuarios = Router();

rotasUsuarios.route('/usuario')
    .get(getUsuario)
    .post(addUsuario)
    .put(verificaJWT, updateUsuario);

rotasUsuarios.route('/usuario/:email')
    .get(verificaJWT, getUsuarioPorEmail)
    .delete(verificaJWT, deleteUsuario);

module.exports = { rotasUsuarios };