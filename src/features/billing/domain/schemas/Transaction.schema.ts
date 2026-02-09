import mongoose, { Schema, model, models } from 'mongoose';
import { Transaction as ITransaction } from '@models/Transaction';

export interface TransactionDocument extends ITransaction, mongoose.Document {
  id: string; // From virtual
}

const TransactionSchema = new Schema<TransactionDocument>(
  {
    stripeId: { type: String, required: true, unique: true, index: true },
    priceId: { type: String, required: true, index: true },
    productId: { type: String, required: true },
    customerId: { type: String, required: false, index: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    currency: { type: String, required: true },
    interval: {
      type: String,
      enum: ['monthly', 'yearly', 'one-time'],
      required: false
    },
    status: {
      type: String,
      enum: ['completed', 'pending', 'canceled'],
      default: 'completed'
    }
  },
  { timestamps: true }
);

// Virtual id mapping
TransactionSchema.virtual('id').get(function () {
  return this._id?.toString();
});

TransactionSchema.set('toObject', { virtuals: true });
TransactionSchema.set('toJSON', { virtuals: true });

// Virtual to populate User
TransactionSchema.virtual('user', {
  ref: 'User',
  localField: 'customerId',
  foreignField: 'customerId',
  justOne: true
});

export const TransactionModel =
  (models.Transaction as mongoose.Model<TransactionDocument>) ||
  model<TransactionDocument>('Transaction', TransactionSchema);

export default TransactionModel;
