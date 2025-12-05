'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Categorias', {
      id: {
        field: 'id_categoria',
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nombre: {
        field: 'nombre_categoria',
        allowNull: false,
        type: Sequelize.STRING
      },
      descripcion: {
        field: 'descripcion_categoria',
        allowNull: true,
        type: Sequelize.STRING
      },
      is_active: {
        field: 'is_active',
        defaultValue: true,
        type: Sequelize.TINYINT
      },
      created_at: {
        type: Sequelize.DATE
      },
      createdAt: {
        field: 'created_at',
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        field: 'updated_at',
        allowNull: false,
        type: Sequelize.DATE
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Categorias');
  }
};