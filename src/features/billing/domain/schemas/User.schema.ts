import mongoose, { Schema, model, models } from 'mongoose';
import { User as IUser } from '@models/User';

export interface UserDocument extends IUser, mongoose.Document {}

const UserSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    surname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    pro: { type: Boolean, default: false },
    customerId: { type: String, unique: true, sparse: true, index: true }
  },
  { timestamps: true }
);

// Añadir virtual `id` para mapear `_id` -> `id` y habilitar virtuals en la salida
UserSchema.virtual('id').get(function () {
  return this._id?.toString();
});
UserSchema.set('toObject', { virtuals: true });
UserSchema.set('toJSON', { virtuals: true });

// Virtual para relacionar User con Product a través de customerId
UserSchema.virtual('products', {
  ref: 'Product',
  localField: 'customerId',
  foreignField: 'customerId',
  justOne: false // Un usuario puede tener varios productos/suscripciones
});

// Prevenir recompilación del modelo en desarrollo (Hot Reload)
export const UserModel =
  (models.User as mongoose.Model<UserDocument>) || model<UserDocument>('User', UserSchema);

export default UserModel;
