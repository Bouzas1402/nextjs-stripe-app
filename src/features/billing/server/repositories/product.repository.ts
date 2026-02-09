import connectDB from '@/lib/db';
import { ProductModel } from '@schemas/Product.schema';
import { Product } from '@models/Product';

export const productRepository = {
  async getAll(): Promise<Product[]> {
    await connectDB();
    const docs = await ProductModel.find().lean();
    return docs.map(d => mapProduct(d));
  },

  async create(data: Omit<Product, 'id'>): Promise<Product> {
    await connectDB();
    const newDoc = await ProductModel.create(data);
    // Convertimos a objeto plano antes de devolver
    const plain = newDoc.toObject();
    return mapProduct(plain);
  }
};

function mapProduct(
  doc: Partial<Product> & { _id?: { toString?: () => string } | string; id?: string }
): Product {
  const id =
    typeof doc.id === 'string'
      ? doc.id
      : doc._id
        ? typeof doc._id === 'string'
          ? doc._id
          : (doc._id.toString?.() ?? '')
        : '';

  return {
    id,
    priceId: String(doc.priceId ?? ''),
    productId: String(doc.productId ?? ''),
    name: String(doc.name ?? ''),
    description: String(doc.description ?? ''),
    price: Number(doc.price ?? 0),
    currency: String(doc.currency ?? ''),
    interval: (doc.interval as Product['interval']) ?? 'monthly',
    customerId: doc.customerId ?? undefined
  };
}
