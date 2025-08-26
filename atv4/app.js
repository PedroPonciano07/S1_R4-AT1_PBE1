const express = require('express');
const app = express();
const PORT = 8081;

app.get('/ano/:ano', (req, res) => {

    try{ 
        
    const ano = parseInt(req.params.ano);

    if (isNaN(ano)) {
        return res.status(400).json({ erro: 'o ano fornecido não é válido.' });
    }

    const isBissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);


    if (isBissexto) {
        
       res.send(`o ano ${ano} é bissexto`);

} else {

    res.send(`o ano ${ano} não é bissexto`);
}

}catch (error) {

    console.error("erro ao processar a operação:", error);
    return res.status(500).send("erro interno do servidor");

}
});

app.listen(PORT, () => {

    console.log(`o servidor está rodando em http://localhost:${PORT}`);

});