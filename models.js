const mongoose = require('mongoose'); // Importa mongoose para definir el esquema y modelo de usuarios

// Esquema de usuarios
const userModel = new mongoose.Schema(
    {
        // Nombre del usuario
        nomUser: {
            type: String,
            required: true
        },

        // Contraseña del usuario
        passUser: {
            type: String,
            required: true
        },
    },
    // Configuración del esquema para incluir timestamps y deshabilitar la versión
    {
        timestamps: true, // Agrega campos de fecha de creación y actualización automáticamente
        versionKey: false // Deshabilita el campo __v que mongoose agrega por defecto para el control de versiones
    }
);

// Crear modelo
const ModelUser = mongoose.model('usuarios', userModel); // Crea un modelo de mongoose llamado 'usuarios' basado en el esquema definido anteriormente

// Exportar modelo
module.exports = ModelUser;