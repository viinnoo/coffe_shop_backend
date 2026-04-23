'use strict';
let md5 = require('md5')
const now = new Date();

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('users', [
      {
        name: "Vinokazu",
        email: "vino@gmail.com",
        password: md5("12345"),
        role: "admin",
        createdAt: now,
        updatedAt: now
      },
      {
        name: "Kasir1",
        email: "kasir1@gmail.com",
        password: md5("12345"),
        role: "kasir",
        createdAt: now,
        updatedAt: now
      },
      {
        name: "Kasir2",
        email: "kasir2@gmail.com",
        password: md5("12345"),
        role: 'kasir',
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
