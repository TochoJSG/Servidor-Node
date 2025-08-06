const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const dotenv = require('dotenv');
dotenv.config(); // Carga el archivo .env

const basename = path.basename(__filename);
const db = {};

const sequelize = new Sequelize(
  process.env.MYSQLDB,      
  process.env.MYSQLUSER,    
  process.env.MYSQLPASS,    
  {
    host: process.env.MYSQLHOST,
    dialect: 'mysql',
    logging: false, // o true si quieres ver las consultas
  }
);

fs.readdirSync(__dirname)// Importación dinámica de modelos
  .filter(file =>
    file.indexOf('.') !== 0 &&
    file !== basename &&
    file.slice(-3) === '.js'
  )
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName=>{// Definir asociaciones si existen
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;