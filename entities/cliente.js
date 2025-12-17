class Cliente {
    constructor(codigo, nome, descricao, telefone, ativo, data_cadastro) {
        this.codigo = codigo;
        this.nome = nome;
        this.descricao = descricao;
        this.telefone = telefone;
        this.ativo = ativo;
        this.data_cadastro = data_cadastro;
    }
}
module.exports = Cliente;