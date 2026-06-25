import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { OrderRepository } from '../repositories/order.repository';
import logger from '../utils/logger';

export class OrderController {
  static async createOrder(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { restaurantId, items, deliveryAddress, coordinates } = req.body;

      const calculation = await OrderRepository.calculateTotal(items, restaurantId);

      const order = await OrderRepository.create({
        userId,
        restaurantId,
        deliveryAddress,
        deliveryLatitude: coordinates.latitude,
        deliveryLongitude: coordinates.longitude,
        totalAmount: calculation.total,
        deliveryFee: calculation.deliveryFee,
        items: calculation.validatedItems
      });

      logger.info(`Order payload context established securely: ${order.id}`);
      res.status(201).json({ message: 'Order mapped execution successful.', order });
    } catch (error: any) {
      logger.error(`Checkout transaction fatal termination: ${error.message}`);
      res.status(500).json({ error: error.message || 'Checkout core engine process collision.' });
    }
  }
}