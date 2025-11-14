export abstract class Produto {

    private _id: number;
    private _nome: string;
    private _preco: number;

    constructor(id: number, nome: string, preco: number) {
        this._id = id;
        this._nome = nome;
        this._preco = preco;
    }

    get id(): number {
        return this._id;
    }
    set id(id: number) {
        this._id = id;
    }

    get nome(): string {
        return this._nome;
    }
    set nome(nome: string) {
        this._nome = nome;
    }

    get preco(): number {
        return this._preco;
    }

    set preco(preco: number) {
        if (preco < 0) {
            throw new Error("Preco nao pode ser negativo");
        }
        this._preco = preco;
    }

    abstract categoria(): string;

    exibirDados(): void {
        console.log(`
        ============================
        Dados do Produto
        ============================
        ID: ${this._id}
        Nome: ${this._nome}
        Preço: R$ ${this._preco.toFixed(2)}
        ============================
        `);
    }

    aplicarDesconto(percentual: number): void {
        if (percentual < 0) {
            throw new Error("Percentual nao pode ser negativo");
        }
        const desconto = this._preco * percentual / 100;
        let novoPreco = this._preco - desconto;
        if (novoPreco < 0) {
            novoPreco = 0;
        }
        this.preco = novoPreco;
    }
}
