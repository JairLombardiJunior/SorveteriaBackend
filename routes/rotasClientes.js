const { Router } = require('express');

const { getClientes,  postClientes, putClientes, addClientes, updateCliente, deleteCliente, getClientePorCodigo } = require('../controllers/clienteController');

const { verificaJWT } = require('../controllers/segurancaController')

const rotasClientes = new Router();

rotasClientes.route('/cliente')
   .get(verificaJWT, getClientes)
   .post(addClientes)
   .put(verificaJWT, updateCliente)
   //.post(postClientes)

rotasClientes.route('/cliente/:codigo')
   .get(verificaJWT, getClientePorCodigo)
   
   //.put(putClientes)
   .delete(verificaJWT, deleteCliente)

module.exports = { rotasClientes };