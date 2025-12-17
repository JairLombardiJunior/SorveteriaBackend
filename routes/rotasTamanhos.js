const { Router } = require('express');

const { getTamanhos, postTamanho, putTamanho, addTamanho, updateTamanho, getTamanhoPorCodigo, deleteTamanho } = require('../controllers/tamanhoController');

const { verificaJWT } = require('../controllers/segurancaController')

const rotasTamanhos = new Router();

rotasTamanhos.route('/tamanho')
   .get(verificaJWT, getTamanhos)
   .post(verificaJWT, addTamanho)
   .put(verificaJWT, updateTamanho)
   //.post(postTamanho)
   

rotasTamanhos.route('/tamanho/:codigo')
   .get(verificaJWT, getTamanhoPorCodigo)
   
   //.put(putTamanho)
   .delete(verificaJWT, deleteTamanho)

module.exports = {rotasTamanhos};