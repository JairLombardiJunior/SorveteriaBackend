class Usuario {
    constructor(/*codigo, , username,*/ email, senha, username, tipo) {
        //this.codigo = codigo;
        //this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.username = username;
        this.tipo = tipo;
    }
}

module.exports = Usuario;