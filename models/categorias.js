'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Categorias extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Categorias.init({
    id:{
      field: 'id_categoria',
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      field: 'nombre_categoria',
      type: DataTypes.STRING,
      allowNull: false
    },
    descripcion: {
      field: 'descripcion_categoria',
      type: DataTypes.STRING,
      allowNull: true
    },
    is_active: {
      field: 'is_active',
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    created_at: {
      field: 'created_at',
      type: DataTypes.DATE,
      allowNull: false
    },
    updated_at: {
      field: 'updated_at',
      type: DataTypes.DATE,
      allowNull: false
    },
    deleted_at:{
      field: 'deleted_at',
      type: DataTypes.DATE,
      allowNull: true
    },
  }, {
    sequelize,
    modelName: 'Categorias',
  });
  return Categorias;
};