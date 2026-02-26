const express = require('express');
const app = express();
const porta = 3000;

// ESSA É A LINHA MÁGICA! 
// Ela diz: "Servidor, entregue qualquer arquivo que estiver na pasta 'public'"
app.use(express.static('public'));

app.listen(porta, () => {
    console.log(`Servidor rodando com sucesso!`);
    console.log(`Abra o seu navegador e acesse: http://localhost:${porta}`);
});