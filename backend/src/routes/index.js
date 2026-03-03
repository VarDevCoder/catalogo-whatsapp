import { Router } from 'express';
import authRoutes from './auth.routes.js';
import tenantRoutes from './tenant.routes.js';
import categoryRoutes from './category.routes.js';
import productRoutes from './product.routes.js';
import catalogRoutes from './catalog.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/tenant', tenantRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/catalog', catalogRoutes);

export default router;
