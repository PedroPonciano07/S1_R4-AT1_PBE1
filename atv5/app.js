const express = require('express');
const app = express();
const PORT = 8081;

app.get('/saudacao/:nome', (req, res) => {

    try{
    const {nome} = req.params;
    const {hora} = req.query;
    
    if (isNaN(hora) || hora < 0 || hora > 23) {
        return res.status(400).json({ erro: 'hora inválida, deve estar entre 0 e 23.' });
    }

    let saudacao;

    if (hora >= 5 && hora < 11) {
        saudacao = 'bom dia';

    } else if (hora >= 12 && hora < 17) {
        saudacao = 'boa tarde';

    } else if (hora >= 18 && hora < 23) {
        saudacao = 'boa noite';
    }

    res.send(`${saudacao}, ${nome}!`);

    }catch (error) {

        console.error("erro ao processar a operação:", error);
        return res.status(500).send("erro interno do servidor");
    
    }
    });

    


app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
    });