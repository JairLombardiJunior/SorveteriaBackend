class Pedidos {
    constructor(codigo, data, sorvete, codigo_cliente, codigo_servico, tamanho, tamanho_nome) {
        this.codigo = codigo;
        this.data = data;
        this.sorvete = sorvete;
        this.codigo_cliente = codigo_cliente;
        this.codigo_servico = codigo_servico;
        this.tamanho = tamanho;
        this.tamanho_nome = tamanho_nome;
    }
}

module.exports = Pedidos;