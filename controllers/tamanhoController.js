const { getTamanhosDB, addTamanhosDB, updateTamanhoDB, deleteTamanhoDB, getTamanhoPorCodigoDB } 
= require('../usecases/tamanhoUseCases')

const getTamanhos = async (request, response) => {
    await getTamanhosDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar as Tamanhos: ' + err
        }));
}

const addTamanho = async (request, response) => {
    await addTamanhosDB(request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Tamanho criado",
            objeto: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

const updateTamanho = async (request, response) => {
    await updateTamanhoDB(request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Tamanho alterada",
            objeto: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

const deleteTamanho = async (request, response) => {
    await deleteTamanhoDB(parseInt(request.params.codigo))
        .then(data => response.status(200).json({
            status: "success", message: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));        
}

const getTamanhoPorCodigo= async (request, response) => {
    await getTamanhoPorCodigoDB(parseInt(request.params.codigo))
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));           
}

module.exports = {
    getTamanhos, addTamanho, updateTamanho, deleteTamanho, getTamanhoPorCodigo
}