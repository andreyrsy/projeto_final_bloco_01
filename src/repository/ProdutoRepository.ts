import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    criar(produto: Produto): void;
    listarTodos(): Produto[];
    buscarPorId(id: number): Produto | undefined;
    atualizar(id: number, produtoAtualizado: Produto): boolean;
    atualizarPreco(id: number, novoPreco: number): boolean;
    deletar(id: number): boolean;
}