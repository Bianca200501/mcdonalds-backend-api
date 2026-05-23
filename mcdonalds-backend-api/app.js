import express from 'express';
import cors from 'cors';
import indexRoutes from './routes/index.routes.js';

const app = express();

// Middlewares globales de procesamiento
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cargar la carpeta pública del Frontend
app.use(express.static('public'));

// Enlace directo de la API a tus controladores de base de datos
app.use('/api/productos', indexRoutes);

// Manejo de errores globales para rutas no asignadas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta solicitada inválida en el backend corporativo'
  });
});

export default app;