const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Software House API',
    description: 'Documentação das rotas de Posições, Funcionários e Usuários',
    version: '1.0.0'
  },
  host: 'localhost:8000',
  schemes: ['http'],
  // Configuração para permitir testar rotas com Token JWT no Swagger UI
  securityDefinitions: {
    apiKeyAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Insira o token no formato: Bearer <seu_token_jwt>'
    }
  }
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./app.js']; // Ponto de entrada que registra as rotas

swaggerAutogen(outputFile, endpointsFiles, doc);