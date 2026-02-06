import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validation.middleware.js';
import { signupSchema, signinSchema } from '../schemas/auth.schema.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/signup', validate(signupSchema), AuthController.signup);
router.post('/signin', validate(signinSchema), AuthController.signin);
router.get('/me', verifyToken, AuthController.me);

export default router;
