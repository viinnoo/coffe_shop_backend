'use strict';
const now = new Date();

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('coffes', [
      {
        name: 'Espresso',
        size: 'Small',
        price: 15000.0,
        image: 'espresso_small.jpg',
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Latte',
        size: 'Medium',
        price: 20000.0,
        image: 'latte_medium.jpg',
        createdAt: now,
        updatedAt: now
      },
      {
        name: 'Cappuccino',
        size: 'Large',
        price: 25000.0,
        image: 'cappuccino_large.jpg',
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.bulkDelete('coffes', null, {});
  }
};
