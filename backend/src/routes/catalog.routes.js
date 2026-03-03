import { Router } from 'express';
import * as controller from '../controllers/catalog.controller.js';

// Rutas PÚBLICAS — sin autenticación
const router = Router();

router.get('/:slug', controller.getBySlug);
router.get('/:slug/products', controller.getProducts);
router.get('/:slug/products/:id', controller.getProduct);

export default router;
