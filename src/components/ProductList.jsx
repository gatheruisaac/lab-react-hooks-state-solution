import React, { useState } from 'react';
import ProductCard from './ProductCard';

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: '$2.50', category: 'Dairy', inStock: true }
];

const ProductList = () => {
   const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Add to cart
  const addToCart = (product) => {
    if (!cart.includes(product.id)) {
      setCart([...cart, product.id]);
    }
  };

  // Filter products
  const filteredProducts =
    selectedCategory === 'All'
      ? sampleProducts
      : sampleProducts.filter((product) => product.category === selectedCategory);

  return (
    <div>
      <h2>Available Products</h2>

      {/* Category filter dropdown */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      {/* Product cards or "no products available" */}
      {filteredProducts.length === 0 ? (
        <p>No products available</p>
      ) : (
        filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            isInCart={cart.includes(product.id)}
          />
        ))
      )}

      {/* Shopping cart section for Jest test */}
      <h2>Shopping Cart</h2>
      <p>Total Items in Cart: {cart.length}</p>
    </div>
  );
};

export default ProductList;
