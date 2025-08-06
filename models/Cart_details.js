// models/CarritoItem.js
module.exports = (sequelize, DataTypes) => {
    const CarritoItem = sequelize.define('carrito_item', {
      idItem: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      carritoId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      productoId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      cantidad: {
        type: DataTypes.INTEGER,
        defaultValue: 1
      }
    }, {
      timestamps: true,
      tableName: 'carrito_item'
    });
  
    CarritoItem.associate = (models) => {
      CarritoItem.belongsTo(models.carrito, { foreignKey: 'carritoId' });
      CarritoItem.belongsTo(models.producto, { foreignKey: 'productoId' });
    };
  
    return CarritoItem;
  };
  

/*module.exports = (sequelize, DataTypes) => {
    return sequelize.define('detalle_carrito', {
      idDetalleCarrito: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      carritoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'carrito',
          key: 'idCarrito'
        }
      },
      productoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'producto',
          key: 'idProducto'
        }
      },
      cantidad: {
        type: DataTypes.FLOAT,
        defaultValue: 1
      }
    }, {
      tableName: 'detalle_carrito',
      timestamps: false
    });
  };*/