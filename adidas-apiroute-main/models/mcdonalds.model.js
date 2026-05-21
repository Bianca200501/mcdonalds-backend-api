import { Schema, model } from 'mongoose';

const McDonaldsSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre de la sucursal es obligatorio'],
        trim: true
    },
    pais: {
        type: String,
        required: [true, 'El país es obligatorio'],
        trim: true
    },
    direccion: {
        type: String,
        required: [true, 'La dirección es obligatoria']
    },
    tieneAutomac: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Esta es la línea clave que arregla el SyntaxError:
export default model('McDonalds', McDonaldsSchema);