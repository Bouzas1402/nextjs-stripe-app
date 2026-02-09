'use client'; // Necesario para usar hooks

import React, { useState } from 'react';
import { Product } from '@models/Product';
import { createCheckoutSessionAction } from '../server/actions/stripe.actions';

export const ProductsList = ({ products }: { products: Product[] }) => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleOpenOne = async (priceId: string) => {
    setLoading(priceId);
    try {
      const { url, error } = await createCheckoutSessionAction(priceId);
      
      if (error) {
        alert(error);
        return;
      }

      if (url) {
        window.location.href = url;
      }
    } catch (err) {
      alert('Error al intentar abrir el checkout');
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div
            key={product.priceId}
            className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <div className="text-2xl font-bold mb-4">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: product.currency
              }).format(product.price)}
              <span className="text-sm text-gray-500 font-normal">/{product.interval}</span>
            </div>
            <button
              disabled={!!loading}
              onClick={() => handleOpenOne(product.priceId)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {loading === product.priceId ? 'Cargando...' : 'Subscribe'}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};
