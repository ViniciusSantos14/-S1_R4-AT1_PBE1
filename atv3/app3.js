const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {
    const { tipo } = req.params;
    const { numUm, numDois } = req.query;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).send("Parâmetros inválidos!");
    }

    let resultado;
    switch (tipo) {
        case "soma":
            resultado = a + b;
            break;
        case "subtracao":
            resultado = a - b;
            break;
        case "multiplicacao":
            resultado = a * b;
            break;
        case "divisao":
            if (b === 0) return res.status(400).send("Erro: divisão por zero!");
            resultado = a / b;
            break;
        default:
            return res.status(400).send("Tipo de operação inválido!");
    }

    res.send(`Resultado da ${tipo}: ${resultado}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});