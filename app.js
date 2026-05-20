const express = require('express');
const dbconnect = require('./config');
const ModelUser = require('./models');

const app = express();

// Permite recibir datos JSON
app.use(express.json());

// ===============================
// CONEXIÓN A MONGODB
// ===============================
dbconnect();


// ===============================
// REGISTRO DE USUARIO
// ===============================
app.post('/register', async (req, res) => {

    try {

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