import app from './app.js';
import { dbConnection } from './config/database.js';
import dotenv from 'dotenv';

// Configurar variables de entorno
dotenv.config();

const PORT = process.env.PORT || 3000;

// Conectar a la Base de Datos
dbConnection();

// Levantar el Servidor HTTP
app.listen(PORT, () => {
  console.log(`🚀 Servidor corporativo corriendo en: http://localhost:${PORT}`);
});