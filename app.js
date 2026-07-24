'use strict';

const express = require('express');
const db = require('./models');

const positionsRouter = require('./routes/position'); 
const employeesRouter = require('./routes/employee');
const usersRouter = require('./routes/users');

const app = express();
app.use(express.json());

// Registra as rotas
app.use('/position', positionsRouter);
app.use('/employee', employeesRouter); 
app.use('/users', usersRouter); 

const PORT = 8000;

db.sequelize.authenticate()
  .then(() => {
    console.log('✅ Conexão com o banco de dados realizada com sucesso!');
    
    app.listen(PORT, () => {
      console.log(`Servidor rodando com sucesso na porta ${PORT}`);
      console.log(`Endpoints disponíveis:`);
      console.log(`   • Positions: http://localhost:${PORT}/position`);
      console.log(`   • Employees: http://localhost:${PORT}/employee`);
      console.log(`   • Users:     http://localhost:${PORT}/users/createUser`);
    });
  })
  .catch((err) => {
    console.error('❌ Erro de conexão com o banco de dados:', err.message);
  });