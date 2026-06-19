import React, { useState } from "react";
import { products } from "./products";
import ProductCard from "./Components/ProductCard";
import './App.css'

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };
  return (
    <>
      <header className = "header"> 
        <h1>პროდუქტების ჩამონათვალი</h1>
        <div class = "cartBox">
          <img class = "cartImg" src="https://www.pngkey.com/png/full/231-2317482_white-shopping-cart-png-download-buy-icon-white.png" alt="cart" />
          <p class = "cartCount">{cartCount} </p>
        </div>
      </header>
      <main class = "productsList">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            changeColor = {product.category === "Electronics" ? "changeColor" : ""}
          />
        ))}
      </main>
    </>
  );
}
