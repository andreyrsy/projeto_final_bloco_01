import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
    private produtos: Produto[] = [];
    private proximoId: number = 1;

    criar(produto: Produto): void {
        if (!produto) {
            throw new Error("Produto não pode ser nulo");
        }
        if (produto.preco < 0) {
            throw new Error("Preco não pode ser negativo");
        }
        produto.id = this.proximoId++;
        this.produtos.push(produto);
    }

    listarTodos(): Produto[] {
        return this.produtos;
    }

    buscarPorId(id: number): Produto | undefined {
        if (id <= 0) {
            throw new Error("ID deve ser maior que zero");
        }
        for (let i = 0; i < this.produtos.length; i++) {
            const produto = this.produtos[i];

            if (produto && produto.id === id) {
                return produto;
            }
        }
        return undefined;
    }

    atualizar(id: number, produtoAtualizado: Produto): boolean {
        if (!produtoAtualizado) {
            throw new Error("Produto não pode ser nulo");
        }
        if (produtoAtualizado.preco < 0) {
            throw new Error("Preço não pode ser negativo");
        }
        for (let i = 0; i < this.produtos.length; i++) {
            const produto = this.produtos[i];

            if (produto && produto.id === id) {
                produtoAtualizado.id = id;
                this.produtos[i] = produtoAtualizado;
                return true;
            }
        }
        return false;
    }

    atualizarPreco(id: number, novoPreco: number): boolean {
        if (id <= 0) {
            throw new Error("ID deve ser maior que zero");
        }
        if (novoPreco < 0) {
            throw new Error("Preco nao pode ser negativo");
        }

        for (let i = 0; i < this.produtos.length; i++) {
            const produto = this.produtos[i];
            if (produto && produto.id === id) {
                produto.preco = novoPreco;
                return true;
            }
        }
        return false;
    }

    deletar(id: number): boolean {
        if (id <= 0) {
            throw new Error("ID deve ser maior que zero");
        }
        const tamanhoAntes = this.produtos.length;
        this.produtos = this.produtos.filter(produto => produto.id !== id);
        return this.produtos.length < tamanhoAntes;
    }
}
