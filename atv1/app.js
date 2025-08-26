const express = require('express');
const app = express();
const PORT = 8081;


app.get("/adicao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm,numDois } = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('os parâmetros devem ser números válidos!');
        }

        const soma = parseFloat(numUm) + parseFloat(numDois);
        res.send(`o resultado da adição é: ${soma}`);

    } catch (error) {

        console.error("erro capturado:", error);
        res.status(500).send("erro interno no servidor!")

    }

});

app.get("/subtracao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm,numDois} = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('os parâmetros devem ser números válidos!');
        }

        const menos =parseFloat(numUm) - parseFloat(numDois);
        res.send(`o resultado da subtração é: ${menos}`);

    } catch (error) {

        console.error("erro capturado:", error);
        res.status(500).send("erro interno no servidor!")

    }

});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {

    try {
        const { numUm, numDois } = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('os parâmetros devem ser números válidos!');
        }

        const vezes = parseFloat(numUm) * parseFloat(numDois);
        res.send(`o resultado da multiplicação é: ${vezes}`);

    } catch (error) {

        console.error("erro capturado:", error);
        res.status(500).send("erro interno no servidor!")

    }

});

app.get("/divisao/:numUm/:numDois", (req, res) => {

    try {
        const {numUm,numDois } = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('os parâmetros devem ser números válidos!');
        }

        const divisao =parseFloat(numUm) / parseFloat(numDois);
        res.send(`o resultado da divisão é: ${divisao}`);

    } catch (error) {

        console.error("erro capturado:", error);
        res.status(500).send("erro interno no servidor!")

    }

});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
});