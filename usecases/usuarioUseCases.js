const { pool } = require('../config');
const Usuario = require('../entities/usuario');

/*const mapRowToUsuario = (row) => new Usuario(
    //row.codigo,
    //row.nome,
    //row.username,
    row.email,
    row.senha,
    row.tipo
);*/

const autenticaUsuarioDB = async (body) => {
    try {
        const { email, senha } = body
        const results = await pool.query(`SELECT * FROM usuarios WHERE email = $1 AND senha = $2`, [email, senha]);

        if (results.rowCount == 0) throw "EMAIL ou senha inválidos";

        const user = results.rows[0];
        return new Usuario(user.email, user.tipo);
    } catch (err) {
        throw "Erro ao autenticar o usuário: " + err;
    }
}

const getUsuarioDB = async () => {
    try {
        const { rows } = await pool.query(`SELECT email, username, tipo FROM usuarios ORDER BY email`);
        return rows.map((usuario) => new Usuario(usuario.email, usuario.username)); 
    } catch (error) {
        throw "Erro ao buscar usuários no banco de dados: " + error.message;
    }
};

const getUsuarioPorEmailDB = async (email) => {
    try {
        const { rows } = await pool.query(`SELECT email, username, tipo FROM usuarios WHERE email=$1`, [email]);
        if (rows.length === 0) throw `Nenhum usuário encontrado com o código ${email}.`;

        return mapRowToUsuario(rows[0]);
    } catch (error) {
        throw "Erro ao buscar usuário por código no banco de dados: " + error.message;
    }
};

const addUsuarioDB = async (body) => {
    try {
        const { email, senha, username } = body;
        //tipo = 'comum';
        const result = await pool.query(`INSERT INTO usuarios (email, senha, username) VALUES ($1, $2, $3) RETURNING email`, [email, senha, username]);
        if (result.rowCount === 0) throw "Erro ao criar usuário.";

        const usuario = result.rows[0];
        return new Usuario(usuario.email, usuario.senha, usuario.username); 
    } catch (error) {
        throw "Erro ao criar usuário no banco de dados: " + error.message;
    }
};

const updateUsuarioDB = async (body) => {
    try {
        const { email, senha } = body;
        const result = await pool.query(`UPDATE usuarios SET senha=$2 WHERE email=$1  RETURNING email, senha, username, tipo`, [email, senha]);
        if (result.rowCount === 0) throw `Nenhum registro encontrado para o email ${email}, não foi possível atualizar.`;

        return mapRowToUsuario(result.rows[0]);
    } catch (error) {
        throw "Erro ao atualizar usuário no banco de dados: " + error.message;
    }
};

const deleteUsuarioDB = async (email) => {
    try {
        const result = await pool.query(`DELETE FROM usuarios WHERE email=$1 RETURNING email, senha, username, tipo`, [email]);
        if (result.rowCount === 0) throw `Nenhum registro encontrado para o email ${email}, não foi possível excluir.`;

        return mapRowToUsuario(result.rows[0]);
    } catch (error) {
        throw "Erro ao excluir usuário no banco de dados: " + error.message;
    }
};

module.exports = { autenticaUsuarioDB, getUsuarioDB, getUsuarioPorEmailDB, addUsuarioDB, updateUsuarioDB, deleteUsuarioDB};
