# SoftwareHouse API

API REST para gerenciamento de funcionários (`Employee`), cargos (`Position`) e controle de acesso com autenticação de usuários (`Users`), desenvolvida como projeto prático da trilha **Desenvolvendo em Node.js** do programa **TIC em Trilhas**.

---

## Tecnologias Utilizadas

- **Node.js** com **Express**
- **Sequelize ORM** (Mapeamento Objeto-Relacional)
- **MySQL** (Banco de dados relacional)
- **JSON Web Token (JWT)** e **Bcrypt.js** (Autenticação e segurança)
- **Swagger UI** (Documentação interativa da API)
- **Jest** e **Supertest** (Testes automatizados)
- Arquitetura **MVC** (Models, Controllers e Routes)

---

## Estrutura do Banco de Dados

A aplicação gerencia as seguintes entidades:

- **`position`**: Cargos disponíveis (`title`, `salary`).
- **`employee`**: Colaboradores (`name`, `hire_date`, `position_id`). Relação **N:1** com `position`.
- **`users`**: Usuários do sistema com acesso autenticado (`name`, `password` criptografada).

---

## Como Executar o Projeto

### Pré-requisitos

- **Node.js** (v18 ou superior)
- **MySQL** em execução

### 1. Instalar as dependências

```bash
npm install
```

### 2. Executar as migrations e seeders

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 3. Gerar a documentação do Swagger

```bash
npm run swagger
```

### 4. Iniciar o servidor

```bash
npm start
```

A API estará disponível em:

```text
http://localhost:8000
```

---

## Documentação da API (Swagger)

Com o servidor em execução, acesse a documentação interativa para visualizar e testar todos os endpoints:

**http://localhost:8000/docs**

> **Autenticação:** Para acessar rotas protegidas, crie um usuário em `/users/createUser`, faça login em `/users/login`, copie o **token JWT** retornado e clique em **Authorize** no Swagger. Informe o token no formato:
>
> ```text
> Bearer <SEU_TOKEN>
> ```