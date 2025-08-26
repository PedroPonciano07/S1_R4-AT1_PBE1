const express = require('express');
const app = express();
const PORT = 8081;

app.get('/imc', (req, res) => {
    const peso = parseFloat(req.query.peso);
    const altura = parseFloat(req.query.altura);

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        return res.status(400).json({ erro: 'parâmetros inválidos, fale o peso e altura válidos' });
    }

    const imc = peso / (altura * altura);
    let classificacao;

    if (imc < 18.5) {
        classificacao = 'baixo peso';
    } else if (imc < 22.9) {
        classificacao = 'peso normal';
    } else if (imc < 23.9) {
        classificacao = 'sobrepeso';
    } else {
        classificacao = 'obesidade';
    }

    res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
    });