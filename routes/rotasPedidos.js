const { Router } = require('express');
const { getPedidos, addPedidos, updatePedidos, deletePedidos, getPedidoPorCodigo} = require('../controllers/pedidoController');
const rotasPedidos = new Router();

const { verificaJWT } = require('../controllers/segurancaController')

rotasPedidos.route('/pedidos')
    .get(verificaJWT, getPedidos)
    .post(verificaJWT, addPedidos)

rotasPedidos.route('/pedidos/:codigo')
    .get(verificaJWT, getPedidoPorCodigo)
    .put(verificaJWT, updatePedidos)
    .delete(verificaJWT, deletePedidos)


module.exports = { rotasPedidos };