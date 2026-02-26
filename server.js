const express = require('express');
const app = express();
const porta = 3000;


app.use(express.static('public'));

app.listen(porta, () => {
    console.log(`Servidor rodando com sucesso!`);
    console.log(`Abra o seu navegador e acesse: http://localhost:${porta}`);
});