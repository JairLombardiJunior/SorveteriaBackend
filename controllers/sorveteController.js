const { getSorvetesDB, addSorveteDB, updateSorveteDB, deleteSorveteDB, getSorvetePorCodigoDB } = require('../usecases/sorveteUseCases')

const getSorvetes = async (request, response) => {
    await getSorvetesDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar os Sorvetes: ' + err
        }));
}

const addSorvete = async (request, response) => {
    await addSorveteDB(request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Sorvete criado",
            objeto: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

const updateSorvete = async (request, response) => {
    await updateSorveteDB(request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Sorvete alterado",
            objeto: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

const deleteSorvete = async (request, response) => {
    await deleteSorveteDB(parseInt(request.params.codigo))
        .then(data => response.status(200).json({
            status: "success", message: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));        
}

const getSorvetePorCodigo= async (request, response) => {
    await getSorvetePorCodigoDB(parseInt(request.params.codigo))
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));           
}

module.exports = {
   getSorvetes, addSorvete, updateSorvete, deleteSorvete, getSorvetePorCodigo
}