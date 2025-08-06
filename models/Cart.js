// models/Carrito.js
module.exports = (sequelize, DataTypes) => {
    const Carrito = sequelize.define('carrito', {
      idCarrito: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      clienteId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    }, {
      timestamps: true,
      tableName: 'carrito'
    });
  
    Carrito.associate = (models) => {
      Carrito.belongsTo(models.clientes, { foreignKey: 'clienteId' });
      Carrito.hasMany(models.carrito_item, { foreignKey: 'carritoId' });
    };
  
    return Carrito;
  };
  
  

/*module.exports = (sequelize, DataTypes) => {
    return sequelize.define('carrito', {
      idCarrito: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'clientes',
          key: 'idCliente'
        }
      },
      fechaCreacion: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
      }
    }, {
      tableName: 'carrito',
      timestamps: false
    });
  };*/
  

/*const mongoose = require('mongoose');
const CartSchema = new mongoose.Schema({
    userId:{ type:String, required:true },
    products:[{
        cartItem:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"Product",
        },
        quantity:{
            type:Number,
            default:1,
        },
    }],
},{ timestamps:true });
module.exports = mongoose.model('Cart', CartSchema);*/