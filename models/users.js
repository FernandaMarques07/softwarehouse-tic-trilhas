'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {}

  User.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    }
    // Os campos created_at e updated_at não precisam ser declarados aqui!
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'Users',
    underscored: true, // Mapeia automaticamente createdAt e updatedAt para created_at e updated_at no MySQL
    timestamps: true  // Garante que o Sequelize gerencie as datas
  });

  return User;
};