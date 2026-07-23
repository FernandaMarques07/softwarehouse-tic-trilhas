'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Employee', [
      {
        name: 'Maria',
        position_id: 1,
        hire_date: new Date("2022-06-01"),
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'João',
        position_id: 1,
        hire_date: new Date("2022-07-01"),
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: 'Pedro',
        position_id: 2,
        hire_date: new Date("2023-08-01"),
        created_at: new Date(),
        updated_at: new Date(),
      },
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Employee', null, {});
  }
};