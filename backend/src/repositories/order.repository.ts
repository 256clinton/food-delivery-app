import db from '../config/db';

interface CreateOrderInput {
  userId: string;
  restaurantId: string;
  deliveryAddress: string;
  deliveryLatitude: number;
  deliveryLongitude: number;
  totalAmount: number;
  deliveryFee: number;
  items: Array<{ menuItemId: string; quantity: number; price: number }>;
}

export class OrderRepository {
  static async calculateTotal(items: Array<{ menuItemId: string; quantity: number }>, restaurantId: string) {
    const itemIds = items.map(i => i.menuItemId);
    const menuItems = await db('menu_items')
      .whereIn('id', itemIds)
      .andWhere('restaurant_id', restaurantId);

    if (menuItems.length !== items.length) {
      throw new Error('Some matching items inside the catalog matrix could not be resolved.');
    }

    let subtotal = 0;
    const validatedItems = items.map(inputItem => {
      const dbItem = menuItems.find(m => m.id === inputItem.menuItemId);
      const cost = Number(dbItem.price) * inputItem.quantity;
      subtotal += cost;
      return {
        menuItemId: inputItem.menuItemId,
        quantity: inputItem.quantity,
        price: Number(dbItem.price)
      };
    });

    const deliveryFee = 4.99; // Standard flat optimization rate
    return { subtotal, deliveryFee, total: subtotal + deliveryFee, validatedItems };
  }

  static async create(input: CreateOrderInput) {
    return await db.transaction(async (trx) => {
      const [order] = await trx('orders')
        .insert({
          user_id: input.userId,
          restaurant_id: input.restaurantId,
          delivery_address: input.deliveryAddress,
          delivery_latitude: input.deliveryLatitude,
          delivery_longitude: input.deliveryLongitude,
          total_amount: input.totalAmount,
          delivery_fee: input.deliveryFee,
          status: 'PENDING'
        })
        .returning('*');

      const itemsToInsert = input.items.map(item => ({
        order_id: order.id,
        menu_item_id: item.menuItemId,
        quantity: item.quantity,
        price: item.price
      }));

      await trx('order_items').insert(itemsToInsert);
      return order;
    });
  }
}