import { Schema, model } from 'mongoose';

const categorySchema = new Schema({
  title: { type: String, required: true },
  image: { type: String },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

export default model('Category', categorySchema);
