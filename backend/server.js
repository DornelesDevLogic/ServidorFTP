// Server.js
const express = require('express');
const cors = require ('cors')

const app = express();

app.use(cors({
  origin: '*'
}));



// Importando e utilizando as rotas para as operações POST
const postRoutes = require('./post');
app.use('/api', postRoutes);

// Importando e utilizando as rotas para as operações GET
const getRoutes = require('./get');
app.use('/api', getRoutes);


const deleteRouter = require('./delete');
app.use('/api', deleteRouter);



// Outras configurações e inicialização do servidor
const port = 3010;
app.listen(port, () => {
    console.log(`Servidor backend rodando na porta ${port}`);
});
