import { Router, Request, Response, NextFunction } from 'express';
import { getUsers, register, login } from '../controllers/userController';
import { registerValidation, loginValidation } from '../validations/userValidation';
import { validationResult } from 'express-validator';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', authMiddleware, getUsers);

router.post('/register', registerValidation, (req: Request, res: Response, next: NextFunction) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	next();
}, register);

router.post('/login', loginValidation, (req: Request, res: Response, next: NextFunction) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).json({ errors: errors.array() });
	}
	next();
}, login);

export default router;
