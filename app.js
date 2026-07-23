'use strict';

const express = require('express');
const db = require('./models'); 
const positionsRouter = require('./routes/position'); 
const employeesRouter = require('./routes/employee');

const app = express();

// O Express interpreta JSON no req.body
app.use(express.json());

// Registra as rotas
app.use('/position', positionsRouter);
app.use('/employee', employeesRouter); 

const PORT = 8000;

db.sequelize.authenticate()
  .then(() => {
    console.log(' Conexão com o banco de dados realizada com sucesso!');
    app.listen(PORT, () => {
      console.log(` Servidor rodando na porta ${PORT}`);
      console.log(` Teste no navegador ou .http: http://localhost:${PORT}/position`);
    });
  })
  .catch((err) => {
    console.error(' Erro de conexão com o banco de dados:', err.message);
  });