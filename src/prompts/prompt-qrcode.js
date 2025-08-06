import chalk from "chalk";

const qrcodePrompt = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QRCODE",) 
    },
    {
        name: "type",
        description: chalk.yellow(
            "Escolha entre o tipo de QRCODE (1 - NORMAL | 2 - TERMINAL)"
        ),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre 1 e 2 \n"),
        required: true,
    },
];

export default qrcodePrompt