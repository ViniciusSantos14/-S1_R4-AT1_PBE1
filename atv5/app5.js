const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome", (req, res) => {
    const { nome } = req.params;
    const { hora } = req.query;
    const h = parseInt(hora);

    if (isNaN(h) || h < 0 || h > 23) {
        console.log("Erro na rota /saudacao → hora inválida");
        return res.status(400).send("Hora inválida!");
    }

    let saudacao;
    if (h < 12) saudacao = "Bom dia";
    else if (h < 18) saudacao = "Boa tarde";
    else saudacao = "Boa noite";

    console.log(`Rota /saudacao chamada → ${saudacao}, ${nome}! (hora: ${h})`);
    res.send(`${saudacao}, ${nome}!`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});