import readlinesync = require("readline-sync");
import { colors } from './src/util/Colors';
import { ProdutoVestuario } from "./src/model/ProdutoVestuario";

export function main() {
    let opcao: number;
    console.log("\nCriar Contas\n");
    while (true) {

        const camisa = new ProdutoVestuario(1, "Camiseta polo", 89.90, "M", "Amarela")
        camisa.aplicarDesconto(20);
        camisa.exibirDados();

        console.log(colors.bg.black, colors.fg.yellow,
            "*****************************************************");
        console.log("                                                     ");
        console.log("                       SHOPEE                        ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Buscar Produto                       ");
        console.log("            3 - Listar Todos Produtos                ");
        console.log("            4 - Atualizar Produto                    ");
        console.log("            5 - Apagar Produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ",
            colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log(colors.fg.whitestrong, "\nShopee Ecommerce!");
            sobre();
            console.log(colors.reset, "");
            process.exit();
        }

        switch (opcao) {
            case 1:
                console.log(colors.fg.whitestrong, "\n\nCadastrar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 2:
                console.log(colors.fg.whitestrong, "\n\nBuscar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 3:
                console.log(colors.fg.whitestrong, "\n\nListar Todos Produtos\n\n", colors.reset);

                keyPress();
                break;
            case 4:
                console.log(colors.fg.whitestrong, "\n\nAtualizar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 5:
                console.log(colors.fg.whitestrong, "\n\nApagar Produto\n\n", colors.reset);

                keyPress();
                break;
            case 6:
                console.log(colors.fg.whitestrong, "\n\Sair\n\n", colors.reset);

                keyPress();
                break;

            default:
                console.log(colors.fg.whitestrong, "\nOpção Inválida!\n", colors.reset);

                keyPress();
                break;
        }
    }
}

function keyPress(): void {
    readlinesync.keyInPause();
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

function sobre(): void {
    console.log("\n -------------------------------------------- ");
    console.log("Projeto Desenvolvido por: ");
    console.log("Andrey Rosa - andreyro@generation.org");
    console.log("github.com/andreyrsy");
    console.log("\n -------------------------------------------- ");
}

main();