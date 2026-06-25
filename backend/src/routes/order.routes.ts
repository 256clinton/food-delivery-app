import { Router } from 'express';
import { OrderController } from '../controllers/order.controller';
import { authenticateJWT, authorizeRoles } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { z } from 'zod';

const router = Router();

const createOrderSchema = z.object({
  restaurantId: z.string().uuid(),
  deliveryAddress: z.string().min(5),
  coordinates: z.object({
    latitude: z.number(),
    longitude: z.number()
  }),
  items: z.array(z.object({
    menuItemId: z.string().uuid(),
    quantity: z.number().int().positive()
  })).min(1)
});

router.post(
  '/',
  authenticateJWT,
  authorizeRoles('CUSTOMER'),
  validateBody(createOrderSchema),
  OrderController.createOrder
);

export default router;