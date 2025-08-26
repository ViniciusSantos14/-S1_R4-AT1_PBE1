const express = require('express');
const app = express();
const PORT = 8081;

app.get("/soma/:numUm/:numDois", (req, res) => {
    const { numUm, numDois } = req.params;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).send("Parâmetros inválidos!");
    }

    res.send(`Resultado do calculo: ${a + b}`);
});

app.get("/subtracao/:numUm/:numDois", (req, res) => {
    const { numUm, numDois } = req.params;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).send("Parametros invalidos!");
    }

    res.send(`Resultado: ${a - b}`);
});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {
    const { numUm, numDois } = req.params;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).send("Parâmetros invalidos!");
    }

    res.send(`Resultado da conta: ${a * b}`);
});

app.get("/divisao/:numUm/:numDois", (req, res) => {
    const { numUm, numDois } = req.params;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (isNaN(a) || isNaN(b)) {
        return res.status(400).send("Parâmetros inválidos!");
    }
    if (b === 0) {
        return res.status(400).send("Erro: divisão por zero!");
    }

    res.send(`Resultado do calculo: ${a / b}`);

  
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});