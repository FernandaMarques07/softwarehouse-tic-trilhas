'use strict';

const { Position } = require('../models');

module.exports = {
    // GET /position
    async index(req, res) {
        try {
            const positions = await Position.findAll();
            return res.json(positions);
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao buscar cargos.", detalhes: error.message });
        }
    },

    // GET /position/:id
    async show(req, res) {
        try {
            const position = await Position.findByPk(req.params.id);
            if (!position) {
                return res.status(404).json({ mensagem: "Cargo não encontrado." });
            }
            return res.json(position);
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao buscar cargo." });
        }
    },

    // POST /position
    async store(req, res) {
    const { title, salary } = req.body;

    if (!title) {
        return res.status(400).json({ error: "O campo título é obrigatório." });
    }

    const position = await Position.create({ title, salary });
    return res.status(201).json(position);
    },

    // PUT /position/:id
    async update(req, res) {
        try {
            const [affectedRows] = await Position.update(req.body, {
                where: { id: req.params.id }
            });

            if (affectedRows > 0) {
                const updatedPosition = await Position.findByPk(req.params.id);
                return res.json(updatedPosition);
            }

            return res.status(404).json({ mensagem: "Cargo não encontrado." });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao atualizar cargo." });
        }
    },

    // DELETE /position/:id
    async delete(req, res) {
        try {
            const rowsDeleted = await Position.destroy({
                where: { id: req.params.id }
            });

            if (rowsDeleted > 0) {
                return res.status(204).send();
            }

            return res.status(404).json({ mensagem: "Cargo não encontrado." });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao deletar cargo." });
        }
    }
};