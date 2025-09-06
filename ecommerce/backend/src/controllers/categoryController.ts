import Category from '../models/Category';
import { Request, Response } from 'express';

export const getCategories = async (req: Request, res: Response) => {
  const categories = await Category.find();
  res.json(categories);
};

export const createCategory = async (req: Request, res: Response) => {
  const { title, image } = req.body;
  const category = new Category({ title, image });
  await category.save();
  res.status(201).json(category);
};
