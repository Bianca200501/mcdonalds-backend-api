import { Router } from 'express';
import { 
  obtenerProductos, 
  crearProducto, 
  eliminarProducto,
  obtenerProductoPorId,
  actualizarProducto
} from '../controllers/mcdonalds.controllers.js';

const router = Router();

// Agregamos '/productos' para que encaje perfecto con app.use('/api', indexRoutes) de app.js
router.get('/productos', obtenerProductos);
router.get('/productos/:id', obtenerProductoPorId);
router.post('/productos', crearProducto);
router.put('/productos/:id', actualizarProducto);
router.delete('/productos/:id', eliminarProducto);

export default router;