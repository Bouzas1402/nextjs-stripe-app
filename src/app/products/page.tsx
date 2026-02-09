import React from 'react';
import { getProducts } from '@/features/billing';
import { ProductsList } from '@/features/billing';

export default async function ProductsPage() {
  'use cache';
  const products = await getProducts();
  return (
    <main className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center bg-gray-600">Our Plans</h1>
      <ProductsList products={products} />
    </main>
  );
}
