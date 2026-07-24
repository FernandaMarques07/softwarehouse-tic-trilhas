const { User } = require('../models');
const { generateToken } = require('../utils/auth');
const bcrypt = require('bcryptjs');

module.exports = {
    // POST /users/createUser
    async createUser(req, res) {
        try {
            const { name, password } = req.body;

            // 1. Validação básica de entrada
            if (!name || !password) {
                return res.status(400).json({ mensagem: "Nome e senha são obrigatórios!" });
            }

            // 2. Verifica se o usuário já existe no banco
            const userExists = await User.findOne({ where: { name } });
            if (userExists) {
                return res.status(400).json({ mensagem: "Usuário já cadastrado!" });
            }

            // 3. Criptografa a senha antes de salvar
            const hashedPassword = await bcrypt.hash(password, 10);

            // 4. Cria o novo usuário
            const newUser = await User.create({
                name,
                password: hashedPassword
            });

            return res.status(201).json({
                id: newUser.id,
                name: newUser.name,
                mensagem: "Usuário criado com sucesso!"
            });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao criar usuário.", erro: error.message });
        }
    },

    // POST /users/login
    async login(req, res) {
        try {
            const { name, password } = req.body;

            if (!name || !password) {
                return res.status(400).json({ mensagem: "Nome e senha são obrigatórios!" });
            }

            // 1. Busca o usuário pelo nome
            const user = await User.findOne({ where: { name } });
            if (!user) {
                return res.status(401).json({ mensagem: "Usuário não encontrado!" });
            }

            // 2. Compara a senha usando compareSync e salva na constante passwordValid
            const passwordValid = bcrypt.compareSync(password, user.password);

            // 3. Verifica se a senha está incorreta
            if (!passwordValid) {
                return res.status(401).json({ mensagem: "Senha incorreta!" });
            }

            // 4. Gera o token JWT caso a senha seja válida
            const token = generateToken(user.name);

            return res.status(200).json({
                mensagem: "Login realizado com sucesso!",
                token
            });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao realizar login.", erro: error.message });
        }
    }
};