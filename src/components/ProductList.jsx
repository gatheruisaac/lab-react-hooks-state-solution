import React, { useState } from 'react';
import ProductCard from './ProductCard';

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: true }
];

const ProductList = ({ filter, onAddToCart }) => {
  const filteredProducts =
    filter === 'all'
      ? sampleProducts
      : sampleProducts.filter((product) => product.category === filter);

  return (
    <div>
      <h2>Available Products</h2>

      {/* Product cards or "no products available" */}
      {filteredProducts.length === 0 ? (
        <p>No products available</p>
      ) : (
        filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))
      )}

    </div>
  );
};

export default ProductList;
