import { Schema, model, Types } from 'mongoose';

const orderSchema = new Schema({
  user_id: { type: Types.ObjectId, ref: 'User', required: true },
  order_id: { type: String, required: true, unique: true },
  products: [{ 
    id: { type: Types.ObjectId, ref: 'Product', required: true },
    count: { type: Number, required: true },
    price: { type: Number, required: true },
  }],
  total: { type: Number, required: true },
  address: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

export default model('Order', orderSchema);
