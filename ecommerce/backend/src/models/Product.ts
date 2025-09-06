import { Schema, model, Types } from 'mongoose';

const productSchema = new Schema({
  category_id: { type: Types.ObjectId, ref: 'Category', required: true },
  title: { type: String, required: true },
  image: { type: String },
  price: { type: Number, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

export default model('Product', productSchema);
