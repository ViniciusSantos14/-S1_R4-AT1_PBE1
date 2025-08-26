const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
    const { ano } = req.params;
    const a = parseInt(ano);

    if (isNaN(a)) {
        console.log("Erro na rota /ano parâmetro inválido");
        return res.status(400).send("Ano inválido!");
    }

    const bissexto = (a % 4 === 0 && a % 100 !== 0) || (a % 400 === 0);
    console.log(`Rota /ano chamada ano ${a} ${bissexto ? "é bissexto" : "não é bissexto"}`);
    res.send(`O ano ${a} ${bissexto ? "é bissexto" : "não é bissexto"}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
