import Product from '../models/Product';
import { Request, Response } from 'express';

export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.find().populate('category_id', 'title');
  res.json(products);
};

export const createProduct = async (req: Request, res: Response) => {
  const { category_id, title, price, image } = req.body;
  const product = new Product({ category_id, title, price, image });
  await product.save();
  res.status(201).json(product);
};
