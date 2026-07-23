"use strict";

module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define("Employee", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        hireDate: {
            type: DataTypes.DATE,
            field: "hire_date",
            allowNull: false
        },
        positionId: {
            type: DataTypes.INTEGER,
            field: "position_id"
        }
    }, {
        tableName: 'Employee',
        underscored: true
    });

    Employee.associate = function(models) {
        Employee.belongsTo(models.Position, { foreignKey: 'positionId' });
    };

    return Employee;
};