const { pool } = require('../config');
const Cliente = require('../entities/cliente')

const getClientesDB = async () => {
    try {     
        const { rows } = await pool.query(`SELECT * FROM cliente ORDER BY nome`);  
        /*const { rows } = await pool.query(`select c.codigo as codigo, p.nome as nome, p.descricao as descricao, p.quantidade_estoque as quantidade_estoque, 
        p.ativo as ativo, p.valor as valor, to_char(p.data_cadastro,'YYYY-MM-DD') as data_cadastro, p.categoria as categoria, c.nome as categoria_nome
        from cliente c
        join tamanhos t on p.tamanho = c.codigo
        order by p.codigo`);*/
        
        return rows.map((cliente) => new Cliente(cliente.codigo, cliente.nome, cliente.descricao, cliente.telefone, 
             cliente.ativo, cliente.data_cadastro 
            ));        
    } catch (err) {
        throw "Erro : " + err;
    }
}

const addClientesDB = async (body) => {
    try {   
        const { nome, telefone, descricao, ativo, data_cadastro } = body; 
        const results = await pool.query(`INSERT INTO cliente (nome, telefone, descricao, ativo, data_cadastro) 
            VALUES ($1, $2, $3, $4, $5)
            returning codigo, nome, telefone, descricao, ativo, to_char(data_cadastro,'YYYY-MM-DD') as data_cadastro`,
        [nome, telefone, descricao, ativo, data_cadastro]);
        const cliente = results.rows[0];
        return new Cliente(cliente.codigo, cliente.nome, cliente.descricao, cliente.telefone, 
            cliente.ativo, cliente.data_cadastro, "");
    } catch (err) {
        throw "Erro ao inserir o cliente: " + err;
    }    
}

const updateClienteDB = async (body) => {
    try {   
        console.log(body);
        const { codigo, nome, telefone, descricao, ativo, data_cadastro }  = body; 
        const results = await pool.query(`UPDATE cliente set nome = $2 , telefone = $3, descricao = $4, 
        ativo = $5, data_cadastro = $6 where codigo = $1 
        returning codigo, nome, telefone, descricao, ativo, to_char(data_cadastro,'YYYY-MM-DD') as data_cadastro`,
        [codigo, nome, telefone, descricao, ativo, data_cadastro]);        
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser alterado`;
        }
        const cliente = results.rows[0];
        return new Cliente(cliente.codigo, cliente.nome, cliente.descricao, cliente.telefone, 
            cliente.ativo, cliente.data_cadastro, "");
    } catch (err) {
        throw "Erro ao alterar o cliente: " + err;
    }      
}

const deleteClienteDB = async (codigo) => {
    try {           
        const results = await pool.query(`DELETE FROM cliente where codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser removido`;
        } else {
            return "cliente removido com sucesso";
        }       
    } catch (err) {
        throw "Erro ao remover o cliente: " + err;
    }     
}

const getClientePorCodigoDB = async (codigo) => {
    try {           
        const results = await pool.query(`SELECT * FROM cliente where codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw "Nenhum registro encontrado com o código: " + codigo;
        } else {
            const cliente = results.rows[0];
            return new Cliente(cliente.codigo, cliente.nome, cliente.telefone, cliente.descricao, 
                cliente.ativo, cliente.data_cadastro, "");
        }       
    } catch (err) {
        throw "Erro ao recuperar o cliente: " + err;
    }     
}

module.exports = {
    getClientesDB, addClientesDB, updateClienteDB, deleteClienteDB, getClientePorCodigoDB
}