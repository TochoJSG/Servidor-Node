// models/Cliente.js
module.exports = (sequelize, DataTypes) => {
    const Cliente = sequelize.define('clientes', {
      idCliente: { 
        type: DataTypes.INTEGER,
        autoIncrement: true, 
        primaryKey: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false
      },
      mail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false
      },
      telefono: {
        type: DataTypes.STRING(10),
        allowNull: false
      },
      direccion: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    }, {
      timestamps: false,
      tableName: 'clientes'
    });
  
    return Cliente;
  };
  
  

/*const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    userName:{ type:String, required:true },
    email:{ type:String, required:true, unique:true },
    password:{ type:String, required:true },
    location:{ type:String, default:"CDMX Mexico", required:true },
},{ timestamps:true });
module.exports = mongoose.model('User', UserSchema);*/