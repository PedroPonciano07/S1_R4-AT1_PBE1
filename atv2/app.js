const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {

    try {

        const { numUm, numDois } = req.query;
        const { operacao } = req.query;
        let resultado;

        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não foram preenchidos!`);
        }

        switch (operacao) {
            case "soma":
                resultado = parseFloat(numUm) + parseFloat(numDois);
                break;

            case "subtracao":
                resultado = parseFloat(numUm) - parseFloat(numDois);
                break;

            case "multiplicacao":
                resultado = parseFloat(numUm) * parseFloat(numDois);
                break;

            case "divisao":
                resultado = parseFloat(numUm) / parseFloat(numDois);
                break;


            default:
                return res.status(400).send(``);
                break;
        }
        res.status(200).send(`o resultado da ${operacao} é: ${resultado}`);


    } catch (error) {
        console.error("erro capturado:", error);
        res.status(500).send("erro interno no servidor!")
    }

});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
});