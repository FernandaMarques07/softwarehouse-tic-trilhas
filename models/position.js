"use strict";

module.exports = (sequelize, DataTypes) => {
    const Position = sequelize.define("Position", {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        salary: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    }, {
        tableName: 'Position', // (evita buscar o nome da tabela como 'Positions')
        underscored: true      // Converte createdAt/updatedAt para created_at/updated_at
    });

    Position.associate = function(models) {
        Position.hasMany(models.Employee, { foreignKey: 'position_id' });
    };

    return Position; 
};