// models/Producto.js
module.exports = (sequelize, DataTypes) => {
    const Producto = sequelize.define('producto', {
      idProducto: { 
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false
      },
      precio: {
        type: DataTypes.FLOAT,//DECIMAL(10, 2),
        allowNull: false
      },
      costo: {
        type: DataTypes.FLOAT,//DECIMAL(10, 2),
        allowNull: false
      },
      descuento: {
        type: DataTypes.FLOAT,//DECIMAL(5, 2),
        defaultValue: 0.0
      },
      stock: {
        type: DataTypes.FLOAT,
        allowNull: false
      },
      descripcion: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      codigoUnico: {
        type: DataTypes.STRING,
        allowNull: false
      },
      activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      },
      deptoVentas: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      materialId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    }, {
      timestamps: false,
      tableName: 'producto'
    });
  
    return Producto;
  };
  


/*const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
    title:{ type:String, required:true },
    supplier:{ type:String, required:true },
    price:{ type:String, required:true },
    imageUrl:{ type:String, required:true },
    description:{ type:String, required:true },
    product_location:{ type:String, required:true },
},{ timestamps:true });
module.exports = mongoose.model('Product', ProductSchema);*/