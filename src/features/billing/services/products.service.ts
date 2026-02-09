import 'server-only';
import { Product } from '@models/Product';
import { productRepository } from '@repositories/product.repository';

export const getProducts = async (): Promise<Product[]> => {
  try {
    // 1. Intentamos leer de la base de datos real
    const dbProducts = await productRepository.getAll();

    return dbProducts || [];
  } catch (error) {
    throw new Error('Failed to fetch products: ' + error);
  }
};

/**
 * Crea un producto en la base de datos local
 */
export async function createProduct(data: Omit<Product, 'id'>): Promise<Product> {
  return await productRepository.create(data);
}
