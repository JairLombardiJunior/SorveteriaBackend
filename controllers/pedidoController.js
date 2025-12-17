const { getPedidosDB, addPedidosDB, updatePedidosDB, deletePedidosDB, getPedidoPorCodigoDB } = require ('../usecases/pedidoUseCases');

const getPedidos = async (request, response) => {
    try {
        const data = await getPedidosDB();
        response.status(200).json(data);
    } catch (err) {
        const errorMessage = typeof err === 'string' ? err : (err.message || 'Erro interno do servidor');
        response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar os Pedidos: ' + errorMessage
        });
    }
}

const addPedidos = async (request, response) => {
    try {
        const data = await addPedidosDB(request.body);
        response.status(200).json({
            status: 'success',
            message: 'Pedido criado com sucesso!',
            objeto: data
        });
    } catch (err) {
        const errorMessage = typeof err === 'string' ? err : (err.message || 'Erro interno do servidor');
        response.status(400).json({
            status: 'error',
            message: errorMessage
        });
    }
}

const updatePedidos = async (request, response) => {
    try {
        const data = await updatePedidosDB({ ...request.body, codigo: parseInt(request.params.codigo) });
        response.status(200).json({
            status: 'success',
            message: 'Pedido editado com sucesso!',
            objeto: data
        });
    } catch (err) {
        const errorMessage = typeof err === 'string' ? err : (err.message || 'Erro interno do servidor');
        response.status(400).json({
            status: 'error',
            message: errorMessage
        });
    }
}

const deletePedidos = async (request, response) => {
    try {
        const data = await deletePedidosDB(parseInt(request.params.codigo));
        response.status(200).json({
            status: 'success',
            message: 'Pedido deletado com sucesso!',
            objeto: data
        });
    } catch (err) {
        const errorMessage = typeof err === 'string' ? err : (err.message || 'Erro interno do servidor');
        response.status(400).json({
            status: 'error',
            message: errorMessage
        });
    }
}

const getPedidoPorCodigo = async (request, response) => {
    try {
        const data = await getPedidoPorCodigoDB(parseInt(request.params.codigo));
        response.status(200).json({ data });
    } catch (err) {
        const errorMessage = typeof err === 'string' ? err : (err.message || 'Erro interno do servidor');
        response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar o pedido: ' + errorMessage
        });
    }
}

module.exports={
    getPedidos, addPedidos, updatePedidos, deletePedidos, getPedidoPorCodigo

}