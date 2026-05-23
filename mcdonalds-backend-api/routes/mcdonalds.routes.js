import { Router } from 'express';
import { 
  obtenerProductos, 
  crearProducto, 
  eliminarProducto,
  obtenerProductoPorId,
  actualizarProducto
} from '../controllers/mcdonalds.controllers.js';

const router = Router();

// Rutas completas para la gestión del recurso de tu examen parcial
router.get('/', obtenerProductos);
router.get('/:id', obtenerProductoPorId);
router.post('/', crearProducto);
router.put('/:id', actualizarProducto);
router.delete('/:id', eliminarProducto);

export default router;