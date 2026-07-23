'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Position', [
      {
        id: 1,
        title: 'Manager',
        salary: 80000,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        title: 'Developer',
        salary: 30000,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Position', null, {});
  }
};