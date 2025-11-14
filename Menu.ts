import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';
import { ProdutoController } from "./src/controller/ProdutoController";
import { ProdutoVestuario } from "./src/model/ProdutoVestuario";
import { ProdutoEscolar } from "./src/model/ProdutoEscolar";
import { ProdutoCalcado } from "./src/model/ProdutoCalcado";

export function main() {
    const controller = new ProdutoController();
    let opcao: number;

    while (true) {

        // const calcado = new ProdutoCalcado(1, "Air Max", 459.00, 43, "mesh")
        // const vestido = new ProdutoVestuario(2, "Vestido", 196.00, "M", "Florido")

        // controller.criar(calcado);
        // controller.criar(vestido);

        console.log(colors.bg.black, colors.fg.yellow,
            "*****************************************************");
        console.log("                                                     ");
        console.log("                       SHOPEE                        ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Buscar Produto                       ");
        console.log("            3 - Listar Todos Produtos                ");
        console.log("            4 - Atualizar Preço Produto              ");
        console.log("            5 - Aplicar Desconto                     ");
        console.log("            6 - Apagar Produto                       ");
        console.log("            7 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ",
            colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 7) {
            console.log(colors.fg.whitestrong, "\nShopee Ecommerce!");
            sobre();
            console.log(colors.reset, "");
            process.exit();
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", colors.reset);
                try {
                    const tipos = ["Vestuario", "Calcado", "Escolar"];
                    const tipoSelecionado = readlinesync.keyInSelect(tipos, "Selecione:", { cancel: false });
                    const nomeProduto = readlinesync.question("Nome: ");
                    const precoProduto = readlinesync.questionFloat("Preco: ");

                    if (tipoSelecionado === 0) {
                        const tamanho = readlinesync.question("Tamanho: ");
                        const cor = readlinesync.question("Cor: ");
                        const produtoVestuario = new ProdutoVestuario(0, nomeProduto, precoProduto, tamanho, cor);

                        controller.criar(produtoVestuario);
                    } else if (tipoSelecionado === 1) {
                        const numero = readlinesync.questionInt("Numero: ");
                        const material = readlinesync.question("Material: ");
                        const produtoCalcado = new ProdutoCalcado(0, nomeProduto, precoProduto, numero, material);

                        controller.criar(produtoCalcado);
                    } else if (tipoSelecionado === 2) {
                        const marca = readlinesync.question("Marca: ");
                        const tipo = readlinesync.question("Tipo: ");
                        const produtoEscolar = new ProdutoEscolar(0, nomeProduto, precoProduto, marca, tipo);

                        controller.criar(produtoEscolar);
                    }
                    console.log(colors.fg.greenstrong, "Produto cadastrado com sucesso!", colors.reset);
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + erro, colors.reset);
                }
                keyPress();
                break;

            case 2:
                console.log(colors.fg.whitestrong, "\n\nBuscar Produto\n\n", colors.reset);
                try {
                    const idBuscar = readlinesync.questionInt("ID: ");
                    const produto = controller.buscarPorId(idBuscar);
                    if (produto) {
                        produto.exibirDados();
                        console.log("Categoria: " + produto.categoria());
                    } else {
                        console.log(colors.fg.yellowstrong, "Nao encontrado!", colors.reset);
                    }
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + erro, colors.reset);
                }
                keyPress();
                break;

            case 3:
                console.log(colors.fg.whitestrong, "\n\nListar Todos Produtos\n\n", colors.reset);
                try {
                    const lista = controller.listarTodos();

                    if (lista.length === 0) {
                        console.log(colors.fg.yellowstrong, "Nenhum produto cadastrado!", colors.reset);
                    } else {
                        console.log(colors.fg.cyanstrong, "Total de produtos: " + lista.length, colors.reset);
                        for (let i = 0; i < lista.length; i++) {
                            const prod = lista[i];
                            if (prod) {
                                prod.exibirDados();
                                console.log("Categoria: " + prod.categoria());
                            }
                        }
                    }
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + erro, colors.reset);
                }
                keyPress();
                break;

            case 4:
                console.log(colors.fg.whitestrong, "\n\nAtualizar Preço do Produto\n\n", colors.reset);
                try {
                    const idProduto = readlinesync.questionInt("ID do produto: ");
                    const novoPrecoProduto = readlinesync.questionFloat("Novo preco: ");

                    const atualizado = controller.atualizarPreco(idProduto, novoPrecoProduto);
                    if (atualizado) {
                        console.log(colors.fg.greenstrong, "Preço atualizado com sucesso!", colors.reset);
                    } else {
                        console.log(colors.fg.yellowstrong, "Produto nao encontrado!", colors.reset);
                    }
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + String(erro), colors.reset);
                }
                keyPress();
                break;

            case 6:
                console.log(colors.fg.whitestrong, "\n\nApagar Produto\n\n", colors.reset);
                try {
                    const idDel = readlinesync.questionInt("ID: ");
                    if (controller.deletar(idDel)) {
                        console.log(colors.fg.greenstrong, "Produto removido com sucesso!", colors.reset);
                    } else {
                        console.log(colors.fg.yellowstrong, "Nao encontrado!", colors.reset);
                    }
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + String(erro), colors.reset);
                }
                keyPress();
                break;

            case 5:
                console.log(colors.fg.whitestrong, "\n\nAplicar Desconto\n\n", colors.reset);
                try {
                    const idDesc = readlinesync.questionInt("ID do produto: ");
                    const percentual = readlinesync.questionFloat("Percentual de desconto (%): ");

                    const produto = controller.buscarPorId(idDesc);
                    if (!produto) {
                        console.log(colors.fg.yellowstrong, "Produto nao encontrado!", colors.reset);
                        keyPress();
                        break;
                    }

                    produto.aplicarDesconto(percentual);
                    console.log(colors.fg.greenstrong, "Desconto aplicado com sucesso!", colors.reset);
                    produto.exibirDados();
                } catch (erro) {
                    console.log(colors.fg.redstrong, "Erro: " + String(erro), colors.reset);
                }
                keyPress();
                break;

            case 7:
                console.log(colors.fg.whitestrong, "\nShopee Ecommerce!");
                sobre();
                console.log(colors.reset, "");
                process.exit();
                break;

            default:
                console.log(colors.fg.whitestrong, "\nOpcao Invalida!\n", colors.reset);
                keyPress();
                break;
        }
    }
}

function keyPress(): void {
    readlinesync.keyInPause();
    console.log("\nPressione enter para continuar...");
}

function sobre(): void {
    console.log("\n -------------------------------------------- ");
    console.log("Projeto Desenvolvido por: ");
    console.log("Andrey Rosa - andreyro@generation.org");
    console.log("github.com/andreyrsy");
    console.log("\n -------------------------------------------- ");
}

main();