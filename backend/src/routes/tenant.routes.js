import { Router } from 'express';
import { auth } from '../middlewares/auth.middleware.js';
import { authorize } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { updateTenantSchema } from '../schemas/tenant.schema.js';
import * as controller from '../controllers/tenant.controller.js';

const router = Router();

router.get('/', auth, controller.get);
router.put('/', auth, authorize('admin'), validate(updateTenantSchema), controller.update);

export default router;
