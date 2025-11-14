import { Produto } from "./Produto";

export class ProdutoVestuario extends Produto {

    private _tamanho: string;
    private _cor: string;

    constructor(id: number, nome: string, preco: number, tamanho: string, cor: string) {
        super(id, nome, preco);
        this._tamanho = tamanho;
        this._cor = cor;
    }

    get tamanho(): string {
        return this._tamanho;
    }

    set tamanho(t: string) {
        this._tamanho = t;
    }

    get cor(): string {
        return this._cor;
    }

    set cor(c: string) {
        this._cor = c;
    }

    exibirDados(): void {
        console.log(`
        ============================
        Dados do Produto
        ============================
        ID: ${this.id}
        Nome: ${this.nome}
        Preço: R$ ${this.preco.toFixed(2)}
        Tamanho: ${this._tamanho}
        Cor: ${this._cor}
        ============================
        `);
    }

    aplicarDesconto(percentual: number): void {
        const desconto = this.preco * percentual / 100;
        this.preco = this.preco - desconto;

        if (this.preco < 0) {
            this.preco = 0;
        }
    }

    categoria(): string {
        return "Vestuário";
    }
}
