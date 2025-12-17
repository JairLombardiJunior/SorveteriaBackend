const { pool } = require('../config');
const Tamanho = require('../entities/tamanho')

const getTamanhosDB = async () => {
    try {    
        const { rows } = await pool.query('SELECT * FROM tamanhos ORDER BY nome');
        return rows.map((tamanho) => new Tamanho(tamanho.codigo, tamanho.nome));        
    } catch (err) {
        throw "Erro : " + err;
    }
}

const addTamanhosDB = async (body) => {
    try {   
        const { nome } = body; 
        const results = await pool.query(`INSERT INTO tamanhos (nome) 
            VALUES ($1)
            returning codigo, nome`,
        [nome]);
        const tamanho = results.rows[0];
        return new Tamanho(tamanho.codigo, tamanho.nome); 
    } catch (err) {
        throw "Erro ao inserir o tamanho: " + err;
    }    
}


const updateTamanhoDB = async (body) => {
    try {   
        const { codigo, nome }  = body; 
        const results = await pool.query(`UPDATE tamanhos set nome = $2 where codigo = $1 
        returning codigo, nome`,
        [codigo, nome]);        
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser alterado`;
        }
        const tamanho = results.rows[0];
        return new Tamanho(tamanho.codigo, tamanho.nome); 
    } catch (err) {
        throw "Erro ao alterar um Tamanho: " + err;
    }      
}

const deleteTamanhoDB = async (codigo) => {
    try {           
        const results = await pool.query(`DELETE FROM tamanhos where codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw `Nenhum registro encontrado com o código ${codigo} para ser removido`;
        } else {
            return "Tamanho removido com sucesso";
        }       
    } catch (err) {
        throw "Erro ao remover o Tamanho: " + err;
    }     
}

const getTamanhoPorCodigoDB = async (codigo) => {
    try {           
        const results = await pool.query(`SELECT * FROM tamanhos where codigo = $1`,
        [codigo]);
        if (results.rowCount == 0){
            throw "Nenhum registro encontrado com o código: " + codigo;
        } else {
            const tamanho = results.rows[0];
            return new Tamanho(tamanho.codigo, tamanho.nome); 
        }       
    } catch (err) {
        throw "Erro ao recuperar um Tamanho: " + err;
    }     
}

module.exports = {
    getTamanhosDB, addTamanhosDB, updateTamanhoDB, deleteTamanhoDB, getTamanhoPorCodigoDB 
}
