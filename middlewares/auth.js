// middlewares/auth.js
const { readToken } = require("../utils/auth");

async function middleware(req, res, next) {
    let token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ mensagem: "Usuário não autorizado!" });
    }

    // Remove o prefixo "Bearer " caso venha na requisição
    if (token.startsWith("Bearer ")) {
        token = token.replace("Bearer ", "");
    }

    try {
        const user = await readToken(token);
        req.user = user; // Salva os dados do usuário dentro da requisição
        return next();   // Autoriza a requisição a ir para o controller
    } catch (error) {
        return res.status(401).json({ mensagem: "Token inválido!" });
    }
}

module.exports = middleware;