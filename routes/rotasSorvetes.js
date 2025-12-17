const { Router } = require('express');

const { getSorvetes, postSorvetes, putSorvetes, addSorvete, updateSorvete, deleteSorvete, getSorvetePorCodigo } = require('../controllers/sorveteController');

const { verificaJWT } = require('../controllers/segurancaController')

const rotasSorvetes = new Router();

rotasSorvetes.route('/sorvete')
   .get(verificaJWT,getSorvetes)
   .post(verificaJWT,addSorvete) 
   .put(verificaJWT, updateSorvete)

rotasSorvetes.route('/sorvete/:codigo')
   .get(verificaJWT, getSorvetePorCodigo)
   .delete(verificaJWT, deleteSorvete)
   

module.exports = { rotasSorvetes };