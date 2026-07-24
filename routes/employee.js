'use strict';

const express = require('express');
const router = express.Router();
const EmployeeController = require('../controllers/employee'); // ajuste o caminho se necessário

// Importa o middleware de autenticação
const middleware = require('../middlewares/auth'); 

// 2. Aplica o middleware para TODAS as rotas declaradas abaixo dele
router.use(middleware);

// A partir daqui, qualquer rota só é acessada com token válido!
router.get('/', EmployeeController.index);
router.get('/', EmployeeController.show);
router.post('/:id', EmployeeController.store);
router.put('/:id', EmployeeController.update);

module.exports = router;