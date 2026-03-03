import { Router } from 'express';
import { auth, authorize } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createProductSchema, updateProductSchema } from '../schemas/product.schema.js';
import * as controller from '../controllers/product.controller.js';

const router = Router();

router.get('/', auth, controller.list);
router.get('/:id', auth, controller.getById);
router.post('/', auth, authorize('admin'), validate(createProductSchema), controller.create);
router.put('/:id', auth, authorize('admin'), validate(updateProductSchema), controller.update);
router.delete('/:id', auth, authorize('admin'), controller.remove);

export default router;
