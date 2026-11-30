const express = require('express');
const app = express();
app.use(express.json());

let produtos = [
    { id: 1, nome: "Produto 1", preco: 10.99 },
    { id: 2, nome: "Produto 2", preco: 20.99 },
    { id: 3, nome: "Produto 3", preco: 30.99 }
];


app.get('/produtos', (req, res) => {
    res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
    const produtoId = Number(req.params.id);

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === produtoId) {
            return res.json(produtos[i]);
        }
    }
    return res.status(404).json({ message: "Produto não encontrado" });
});

app.post('/produtos', (req, res) => {
    const novoProduto = {
        id: produtos.length + 1,
        nome: req.body.nome,
        preco: req.body.preco
    };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
    console.log(produtos);
});

app.put('/produtos/:id', (req, res) => {
    const produtoId = Number(req.params.id);
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === produtoId) {
            produtos[i].nome = req.body.nome;
            produtos[i].preco = req.body.preco;
            return res.json(produtos[i]), console.log(produtos);
        }
    }
    return res.status(404).json({ message: "Produto não encontrado" });
});


app.delete('/produtos/:id', (req, res) => {
    const produtoId = Number(req.params.id);
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === produtoId) {
            const produtoRemovido = produtos.splice(i, 1);
            return res.json(produtoRemovido[0]), console.log(produtos);
        }
    }
    return res.status(404).json({ message: "Produto não encontrado" });
})


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
})


