app.get("/calculadora", (req, res) => {
    const { operacao, numUm, numDois } = req.query;
    const a = parseFloat(numUm);
    const b = parseFloat(numDois);

    if (!operacao || isNaN(a) || isNaN(b)) {
        console.log("Erro na rota /calculadora  parâmetros inválidos");
        return res.status(400).send("Parâmetros inválidos!");
    }

    let resultado;
    if (operacao === "soma") {
        resultado = a + b;
    } else if (operacao === "subtracao") {
        resultado = a - b;
    } else if (operacao === "multiplicacao") {
        resultado = a * b;
    } else if (operacao === "divisao") {
        if (b === 0) {
            console.log("Erro na rota /calculadora divisão por zero");
            return res.status(400).send("Erro: divisão por zero!");
        }
        resultado = a / b;
    } else {
        console.log("Erro na rota /calculadora operação inválida");
        return res.status(400).send("Operação inválida!");
    }

    console.log(`Rota /calculadora chamada  ${operacao} de ${a} e ${b} = ${resultado}`);
    res.send(`Resultado: ${resultado}`);
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
