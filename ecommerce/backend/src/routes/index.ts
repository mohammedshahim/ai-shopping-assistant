import { Router } from 'express';

const router = Router();

import userRoutes from './user';
import productRoutes from './product';
import categoryRoutes from './category';
import orderRoutes from './order';

router.use('/users', userRoutes);
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/orders', orderRoutes);

export default router;
