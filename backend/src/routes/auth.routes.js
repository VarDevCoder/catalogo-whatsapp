import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';
import { registerSchema, loginSchema, refreshSchema } from '../schemas/auth.schema.js';
import * as controller from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', validate(registerSchema), controller.register);
router.post('/login', validate(loginSchema), controller.login);
router.post('/refresh', validate(refreshSchema), controller.refresh);
router.get('/me', auth, controller.me);

export default router;
