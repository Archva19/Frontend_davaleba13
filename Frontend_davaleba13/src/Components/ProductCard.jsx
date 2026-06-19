import React from "react";

export default function ProductCard({ product, onAddToCart, changeColor }) {
  const { id, title, price, category } = product;

  return (
    <>
      <div className = {`productCard ${changeColor}`}>
        <div>
          <p>Category: {category}</p>
          <h3>{title}</h3>
          <p>price: {price}</p>
        </div>
        <div>
          <button onClick={onAddToCart}>Add to cart</button>
        </div>
      </div>
    </>
  );
}
