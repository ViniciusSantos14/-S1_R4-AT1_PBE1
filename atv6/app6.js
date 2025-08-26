const express = require('express');
const app = express();
const PORT = 8081;


app.get("/imc", (req, res) => {
    const { peso, altura } = req.query;
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (isNaN(p) || isNaN(a) || a <= 0) {
        console.log("Erro na rota /imc → parâmetros inválidos");
        return res.status(400).send("Parâmetros inválidos!");
    }

    const imc = p / (a * a);
    let classificacao;

    if (imc < 18.5) classificacao = "Baixo peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    console.log(`Rota /imc chamada → peso=${p}, altura=${a}, IMC=${imc.toFixed(2)}, classificação=${classificacao}`);
    res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});