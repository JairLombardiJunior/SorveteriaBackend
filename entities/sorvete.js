class Sorvete {
    constructor(codigo, sabor, descricao, quantidade_estoque, ativo, valor, data_cadastro, tamanho, tamanho_nome) {
        this.codigo = codigo;
        this.sabor = sabor;
        this.descricao = descricao;
        this.quantidade_estoque = quantidade_estoque;
        this.ativo = ativo;
        this.valor = valor;
        this.data_cadastro = data_cadastro;
        this.tamanho = tamanho;
        this.tamanho_nome = tamanho_nome;
    }
}

module.exports = Sorvete;