const express = require('express'); // Importa Express para crear el servidor y manejar las rutas
const dbconnect = require('./config'); // Importa la función de conexión a MongoDB desde el archivo config.js
const ModelUser = require('./models'); // Importa el modelo de usuario definido en models.js para interactuar con la colección de usuarios en MongoDB

const app = express(); // Crea una instancia de Express para configurar el servidor

// Permite recibir datos JSON
app.use(express.json());

dbconnect(); // Llama a la función de conexión para establecer la conexión con MongoDB


// ===============================
// REGISTRO DE USUARIO
// ===============================
app.post('/register', async (req, res) => { // Define una ruta POST para el registro de usuarios en la ruta '/register'
    try { // Maneja la lógica de registro dentro de un bloque try-catch para capturar errores

        // Obtener datos enviados
        const body = req.body;

        // Crear usuario en MongoDB
        const respuesta = await ModelUser.create(body);

        // Respuesta exitosa
        res.status(200).send({
            mensaje: 'Usuario registrado correctamente',
            data: respuesta
        });

    } catch (error) {

        // Respuesta de error
        res.status(500).send({
            mensaje: 'Error al registrar usuario',
            error: error.message
        });

    }

});


// ===============================
// LOGIN DE USUARIO
// ===============================
app.post('/login', async (req, res) => {

    try {

        // Obtener usuario y contraseña
        const { nomUser, passUser } = req.body;

        // Buscar usuario en MongoDB
        const usuario = await ModelUser.findOne({
            nomUser: nomUser,
            passUser: passUser
        });

        // Validar autenticación
        if (usuario) {

            res.status(200).send({
                mensaje: 'Autenticación satisfactoria'
            });

        } else {

            res.status(401).send({
                mensaje: 'Error en la autenticación'
            });

        }

    } catch (error) {

        res.status(500).send({
            mensaje: 'Error del servidor',
            error: error.message
        });

    }

});


// ===============================
// SERVIDOR
// ===============================
app.listen(3005, () => {
    console.log('Server is running on port 3005');
});