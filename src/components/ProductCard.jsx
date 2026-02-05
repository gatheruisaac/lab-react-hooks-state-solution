import React from 'react';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div
      className={`${styles.card} ${!product.inStock ? styles.outOfStock : ''}`}
            style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '1rem',
        width: '180px',
        textAlign: 'center',
        margin: '0.5rem',
      }}
    >
      <h3>{product.name}</h3>
      <p>Price: {product.price}</p>
      <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>

      <button 
        data-testid={'product-' + product.id}
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
        style={{
          marginTop: '0.5rem',
          padding: '0.3rem 0.7rem',
          cursor: !product.inStock ? 'not-allowed' : 'pointer',
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
