const db = require('../models');
const Producto = db.Producto;
const sequelize = db.sequelize;
/*exports.getAllProducts= async (req, res)=>{
  try{
    const respuesta = await Product.findAll();
    console.log('Productos:', products); 
    res.json(respuesta);
  }catch(err){
    console.error('Error al obtener productos:', err);  
    res.status(500).json({ error: err.message });
  }
};*/

exports.getAllProducts = async (req, res) => {
  try{
    const products = await sequelize.query('SELECT * FROM consulta_prods>
      type: db.sequelize.QueryTypes.SELECT
    });
    /*const products = await sequelize.query('CALL getAllProducts()', {/>
      type: Sequelize.QueryTypes.SELECT
    });*/
    res.json(products);
  }catch(err){
    res.status(500).json({ error: err.message });
  }
};
exports.getProductByName = async (req, res) => {
    let { nombre } = req.query;
    //let { nombre } = req.query.nombre;
    try {
     //if (!nombre) {   return res.status(400).json({ message: 'El nombre>
     nombre = nombre.toUpperCase();
     const results = await sequelize.query('CALL busqueda_por_nombre(:nom>
       {
         replacements: { nombre },
         type: db.sequelize.QueryTypes.SELECT
       }
     );
     const resProcesado = results.map(item => {
       if(item.nombre){
         return { ...item, nombre: item.nombre.toUpperCase() };
       }
       return item;
     });
     res.status(200).json(resProcesado);
   } catch (error) {
     //console.error('Error en getProductByName:', error);
     res.status(500).json({ message: 'Error interno del servidor' });
   }
 };
 /*exports.getProductById= async (req, res) => {
  try{
    const product = await Prod uct.findByPk(r eq.params.id);
    if (!product) return res.status(404).json({ er ror: 'Producto no enc>
    res.json(p roduct);
  }catch(er r){
    res.status(500).json({ err or: er r.message });
  }
};*/

/*exports.createProduct= async (req, res) => {
  try{
    const newProduct = await Product.create(req.body);
    res.status(201).json(newProduct);
  }catch(err){
    res.status(400).json({ error: err.message });
  }
};*/