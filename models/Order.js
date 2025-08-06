// models/Venta.js
module.exports = (sequelize, DataTypes) => {
    const Venta = sequelize.define('venta', {
      idVenta: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      idTransaccion: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      fecha: {
        type: DataTypes.DATE,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false
      },
      clienteId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      monto: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      plataformaId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      modoId: {
        type: DataTypes.INTEGER,
        allowNull: false
      }
    }, {
      timestamps: false,
      tableName: 'venta'
    });
  
    Venta.associate = (models) => {
      Venta.belongsTo(models.clientes, { foreignKey: 'clienteId' });
      Venta.hasMany(models.detalle_venta, { foreignKey: 'ventaId' });
    };
  
    return Venta;
  };
  


/*module.exports = (sequelize, DataTypes) => {
    return sequelize.define('venta', {
      idVenta: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      idTransaccion: DataTypes.INTEGER,
      fecha: {
        type: DataTypes.DATE,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING(66),
        allowNull: false
      },
      clienteId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'clientes',
          key: 'idCliente'
        }
      },
      monto: {
        type: DataTypes.FLOAT,
        allowNull: false
      },
      plataformaId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      modoId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      subTotal: {
        type: DataTypes.FLOAT,
        defaultValue: 0
      },
      total: {
        type: DataTypes.FLOAT,
        defaultValue: 0
      },
      delivery_status: {
        type: DataTypes.STRING(33),
        defaultValue: 'pending'
      },
      payment_status: {
        type: DataTypes.STRING(33),
        defaultValue: 'pending'
      }
    }, {
      tableName: 'venta',
      timestamps: false
    });
  };*/
  
/*const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
    userId:{ type:String, required:true },
    custumerId:{ type:String, required:true },
    productId:{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref:"Product" 
    },
    quantity:{ type:Number, required:true },
    subTotal:{ type:Number, required:true },
    total:{ type:Number, required:true },
    delivery_status:{ type:Number, default:"pending" },
    payment_status:{ type:String, required:true },
},{ timestamps:true });

module.exports = mongoose.model('Order', OrderSchema);*/