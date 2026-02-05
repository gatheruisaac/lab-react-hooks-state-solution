import React from 'react';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product, addToCart, isInCart }) => {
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

      {/* TODO: Implement Add to Cart button functionality */}
      <button 
        data-testid={'product-' + product.id}
                onClick={() => addToCart(product)}
        disabled={!product.inStock || isInCart}
        style={{
          marginTop: '0.5rem',
          padding: '0.3rem 0.7rem',
          cursor: !product.inStock || isInCart ? 'not-allowed' : 'pointer',
        }}
      >
        {isInCart ? 'Added to Cart' : 'Add to Cart'}
      </button>
           {/* Cart message */}
      {isInCart && (
        <p style={{ fontSize: '0.8rem', color: 'green' }}>
          {product.name} is in your cart
        </p>
      )}
    </div>
  );
};

export default ProductCard;
