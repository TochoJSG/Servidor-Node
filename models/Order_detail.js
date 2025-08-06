// models/DetalleVenta.js
module.exports = (sequelize, DataTypes) => {
  const DetalleVenta = sequelize.define('detalle_venta', {
    idDetalle: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    productoId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    ventaId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    timestamps: false,
    tableName: 'detalle_venta'
  });

  DetalleVenta.associate = (models) => {
    DetalleVenta.belongsTo(models.venta, { foreignKey: 'ventaId' });
    DetalleVenta.belongsTo(models.producto, { foreignKey: 'productoId' });
  };

  return DetalleVenta;
};
