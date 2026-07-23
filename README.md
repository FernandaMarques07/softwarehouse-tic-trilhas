# SoftwareHouse API

API REST para gerenciamento de funcionários (`Employee`) e seus respectivos cargos (`Position`), desenvolvida como projeto prático da trilha **Desenvolvendo em Node.js** do programa **TIC em Trilhas**.

---

## Tecnologias Utilizadas

- **Node.js** com **Express**
- **Sequelize ORM** (Mapeamento Objeto-Relacional)
- **MySQL** (Banco de dados relacional)
- **Jest** & **Supertest** (Testes de integração automatizados)
- Padrão Arquitetural **MVC** (Models, Controllers e Routes)

---

## Estrutura do Banco de Dados

A aplicação lida com o relacionamento de **1 para N** (Um cargo possui muitos funcionários):

- **(`position`)**: Representa os cargos disponíveis (`title`, `salary`).
- **(`employee`)**: Representa os colaboradores (`name`, `hire_date`, `position_id`).

---

## Como Executar o Projeto

### Pré-requisitos
- Node.js instalado
- Banco de dados MySQL

#### Instalar as dependências:

```
npm install
```
#### Executar as Migrations e Seeders (Sequelize):

```
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

#### Iniciar o servidor:

```
npm start
A API estará rodando em http://localhost:8000.
```
