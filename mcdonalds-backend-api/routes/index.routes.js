import { Router } from 'express';
import mcdonaldsRouter from './mcdonalds.routes.js'; //  ¡Aquí pones el nuevo nombre!

const router = Router();

// Vincula tus nuevas rutas al endpoint /api/mcdonalds
router.use('/mcdonalds', mcdonaldsRouter);

export default router;