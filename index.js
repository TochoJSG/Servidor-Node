const express = require('express');
const dotenv = require('dotenv');
const routes = require('./routes/index'); 
const db = require('./models/index.js');

const sequelize = db.sequelize;

const app = express();
dotenv.config();

const port = process.env.PORT || 8085;

// Middleware
app.use(express.json({ limit:'10mb' }));
app.use(express.urlencoded({ limit:'10mb', extended: true }));

// Rutas
app.use('/api', routes);

// Conexión y sincronización
sequelize.authenticate()
  .then(() => {
    console.log(' Conexión establecida con MySQL');
    return sequelize.sync(); // Usa { force: true } si necesitas resetear tablas
  })
  .then(() => {
    app.listen(port, () => {
      console.log(`Servidor corriendo en http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error('Error al conectar con MySQL:', err);
  });

/*
Notas importantes:
1. El orden en que se ponen las sentencias importa, no puedes utilizar algo antes de tenerlo
2. req y res son abreviaciones de 'request' solicitud y 'response' respuesta, es como se gestionan los procesos puediendo agregar un parametro mas para procesos de callback, 'err' de error para la gestion de errores
3. Muchas de las palabras utilizadas aqui ya estan definidas, no debemos entenderlas sinno conocerlas, como 'use', 'limit', 'listen' son metodos o parametros ya definidos que podemos consultar en el catalogo de opciones y aprenderlas es mera cuestion de practica
*/