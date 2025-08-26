const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {

try {

    const { numUm, numDois } = req.query;
    const { tipo } = req.params;
    

    if (isNaN(numUm) || isNaN(numDois)) {
        return res.status(400).send(`campos obrigatórios não foram preenchidos`);
    }
    let resultado = 0;
    switch (tipo) {
        case soma:
            resultado = parseFloat(numUm) + parseFloat(numDois);
            break;

        case subtracao:
            resultado = parseFloat(numUm) - parseFloat(numDois);
            break;

        case multiplicacao:
            resultado = parseFloat(numUm) * parseFloat(numDois);
            break;

        case divisao:
            resultado = parseFloat(numUm) / parseFloat(numDois);
            

            if (numDois == 0){
                return res.status(400).send(`nao é possível dividir por zero`);

            }
            break;
        default:
            return res.status(400).send(`selecione uma das operações`);
            break;
    }
    res.status(200).send(`o resultado da ${tipo} é: ${resultado}`);


} catch (error) {
    console.error("erro capturado:", error);
    res.status(500).send("erro interno no servidor!")
}

});

app.listen(PORT, () => {
console.log(`servidor rodando em http://localhost:${PORT}`)
});