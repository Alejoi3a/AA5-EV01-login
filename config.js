const mongoose = require('mongoose'); // importa mongoose para la conexión a MongoDB

// Función para conectar a MongoDB
const dbconnect = () => {
    mongoose.set('strictQuery', true); // Configura mongoose para usar consultas estrictas
    // Conectar a MongoDB utilizando la URL de conexión
    mongoose.connect(
        'mongodb://Adso_alejo:2027a@ac-ruprirr-shard-00-00.lp9eilp.mongodb.net:27017,ac-ruprirr-shard-00-01.lp9eilp.mongodb.net:27017,ac-ruprirr-shard-00-02.lp9eilp.mongodb.net:27017/login_adso?ssl=true&replicaSet=atlas-l5b35o-shard-0&authSource=admin&appName=MongoDBADSO'
    )
    // promesa para manejar la conexión exitosa o el error
    .then(() => console.log('Connected to MongoDB')) // Si la conexión es exitosa, se muestra un mensaje en la consola
    .catch((error) => console.error('Error connecting to MongoDB:', error)); // Si hay un error al conectar, se muestra un mensaje de error en la consola
};
// Exportar la función de conexión para que pueda ser utilizada en otros archivos
module.exports = dbconnect;