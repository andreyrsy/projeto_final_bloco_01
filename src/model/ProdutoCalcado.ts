import { Produto } from "./Produto";

export class ProdutoCalcado extends Produto {

    private _numero: number;
    private _material: string;

    constructor(id: number, nome: string, preco: number, numero: number, material: string) {
        super(id, nome, preco);
        this._numero = numero;
        this._material = material;
    }

    get numero(): number {
        return this._numero;
    }

    set numero(n: number) {
        this._numero = n;
    }

    get material(): string {
        return this._material;
    }

    set material(m: string) {
        this._material = m;
    }

    exibirDados(): void {
        console.log(`
        ============================
        Dados do Produto
        ============================
        ID: ${this.id}
        Nome: ${this.nome}
        Preço: R$ ${this.preco.toFixed(2)}
        Número: ${this._numero}
        Material: ${this._material}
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
        return "Calçado";
    }
}
