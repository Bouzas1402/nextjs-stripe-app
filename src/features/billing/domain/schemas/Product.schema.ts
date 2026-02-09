import mongoose, { Schema, model, models } from 'mongoose';
import { Product as IProduct } from '@models/Product';

export interface ProductDocument extends IProduct, mongoose.Document {}

const ProductSchema = new Schema<ProductDocument>(
  {
    priceId: { type: String, required: true, unique: true, index: true },
    productId: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    currency: { type: String, required: true },
    customerId: { type: String, required: false, index: true },
    interval: { type: String, enum: ['monthly', 'yearly', 'one-time'], required: false }
  },
  { timestamps: true }
);
// Añadir virtual `id` para mapear `_id` -> `id` y habilitar virtuals en la salida
ProductSchema.virtual('id').get(function () {
  return this._id?.toString();
});
ProductSchema.set('toObject', { virtuals: true });
ProductSchema.set('toJSON', { virtuals: true });

// Virtual para relacionar Product con User a través de customerId
ProductSchema.virtual('user', {
  ref: 'User', // El modelo a buscar
  localField: 'customerId', // El campo en Product
  foreignField: 'customerId', // El campo en User
  justOne: true // Un producto solo tiene un dueño
});

// En Next.js, durante el desarrollo con recarga en caliente, el modelo puede ya existir.
export const ProductModel =
  (models.Product as mongoose.Model<ProductDocument>) ||
  model<ProductDocument>('Product', ProductSchema);

export default ProductModel;
