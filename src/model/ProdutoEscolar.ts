import { Produto } from "./Produto";

export class ProdutoEscolar extends Produto {

    private _marca: string;
    private _tipo: string;

    constructor(id: number, nome: string, preco: number, marca: string, tipo: string) {
        super(id, nome, preco);
        this._marca = marca;
        this._tipo = tipo;
    }

    get marca(): string {
        return this._marca;
    }

    set marca(m: string) {
        this._marca = m;
    }

    get tipo(): string {
        return this._tipo;
    }

    set tipo(t: string) {
        this._tipo = t;
    }

    exibirDados(): void {
        console.log(`
        ============================
        Dados do Produto
        ============================
        ID: ${this.id}
        Nome: ${this.nome}
        Preço: R$ ${this.preco.toFixed(2)}
        Marca: ${this._marca}
        Tipo: ${this._tipo})
        ============================
        `);
    }

    aplicarDesconto(porcentagem: number): void {
        const desconto = this.preco * porcentagem / 100;
        this.preco = this.preco - desconto;
        if (this.preco < 0) {
            this.preco = 0;
        }
    }

    categoria(): string {
        return "Escolar";
    }
}
