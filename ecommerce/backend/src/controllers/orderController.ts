import Order from '../models/Order';
import { Request, Response } from 'express';

export const getOrders = async (req: Request, res: Response) => {
  const orders = await Order.find();
  res.json(orders);
};

export const createOrder = async (req: Request, res: Response) => {
  const { user_id, products, address } = req.body;
  const order_id = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const total = products.reduce((sum: number, item: { price: number; count: number }) => sum + item.price * item.count, 0);
  const order = new Order({ user_id, order_id, products, total, address });
  await order.save();
  res.status(201).json(order);
};
