'use strict';

const { Employee, Position } = require('../models');

module.exports = {
    // GET /employee
    async index(req, res) {
        try {
            const employees = await Employee.findAll({
                include: [{ model: Position }]
            });
            return res.json(employees);
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao buscar funcionários.", detalhes: error.message });
        }
    },

    // GET /employee/:id
    async show(req, res) {
        try {
            const employee = await Employee.findByPk(req.params.id, {
                include: [{ model: Position }]
            });

            if (!employee) {
                return res.status(404).json({ mensagem: "Funcionário não encontrado." });
            }

            return res.json(employee);
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao buscar funcionário." });
        }
    },

    // POST /employee
    async store(req, res) {
        try {
            const newEmployee = await Employee.create(req.body);
            return res.status(201).json(newEmployee);
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao criar funcionário." });
        }
    },

    // PUT /employee/:id
    async update(req, res) {
        try {
            const [affectedRows] = await Employee.update(req.body, {
                where: { id: req.params.id }
            });

            if (affectedRows > 0) {
                const updatedEmployee = await Employee.findByPk(req.params.id, {
                    include: [{ model: Position }]
                });
                return res.json(updatedEmployee);
            }

            return res.status(404).json({ mensagem: "Funcionário não encontrado." });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao atualizar funcionário." });
        }
    },

    // DELETE /employee/:id
    async delete(req, res) {
        try {
            const rowsDeleted = await Employee.destroy({
                where: { id: req.params.id }
            });

            if (rowsDeleted > 0) {
                return res.status(204).send();
            }

            return res.status(404).json({ mensagem: "Funcionário não encontrado." });
        } catch (error) {
            return res.status(500).json({ mensagem: "Erro ao deletar funcionário." });
        }
    }
};