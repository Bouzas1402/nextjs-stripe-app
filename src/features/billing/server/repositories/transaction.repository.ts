import connectDB from '@/lib/db';
import { TransactionModel } from '@schemas/Transaction.schema';
import { Transaction } from '@models/Transaction';

export const transactionRepository = {
  /**
   * Registra una nueva transacción en la base de datos local
   */
  async create(data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    await connectDB();
    const newDoc = await TransactionModel.create(data);

    // Convertimos a objeto plano y mapeamos
    const plain = newDoc.toObject();
    return mapTransaction(plain);
  },

  /**
   * Obtiene todas las transacciones de un cliente por su ID de Stripe
   */
  async getByCustomerId(customerId: string): Promise<Transaction[]> {
    await connectDB();
    const docs = await TransactionModel.find({ customerId }).sort({ createdAt: -1 }).lean();

    return docs.map(mapTransaction);
  },

  /**
   * Obtiene una transacción por su ID de base de datos
   */
  async getById(id: string): Promise<Transaction | null> {
    await connectDB();
    const doc = await TransactionModel.findById(id).lean();
    if (!doc) return null;
    return mapTransaction(doc);
  }
};

/**
 * Mapea un documento de MongoDB a la interfaz Transaction
 */
function mapTransaction(doc: unknown): Transaction {
  const d = doc as Record<string, unknown>;
  const id = (d.id as string) || (d._id as { toString: () => string })?.toString() || '';

  return {
    id,
    stripeId: String(d.stripeId ?? ''),
    priceId: String(d.priceId ?? ''),
    productId: String(d.productId ?? ''),
    customerId: d.customerId ? String(d.customerId) : undefined,
    name: String(d.name ?? ''),
    description: d.description ? String(d.description) : undefined,
    price: Number(d.price ?? 0),
    currency: String(d.currency ?? ''),
    interval: d.interval as Transaction['interval'],
    status: (d.status as Transaction['status']) || 'completed',
    createdAt: d.createdAt instanceof Date ? d.createdAt : new Date(d.createdAt as string),
    updatedAt: d.updatedAt instanceof Date ? d.updatedAt : new Date(d.updatedAt as string)
  };
}
