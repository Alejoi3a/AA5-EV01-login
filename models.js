const mongoose = require('mongoose');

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
    {
        timestamps: true,
        versionKey: false
    }
);

// Crear modelo
const ModelUser = mongoose.model('usuarios', userModel);

// Exportar modelo
module.exports = ModelUser;