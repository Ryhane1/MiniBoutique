// import products from "./products.json";
import { useState } from "react";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

export default function ProductList({products} ) {

  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [productList, setProductList] = useState(products);

  const filteredProducts =
  selectedCategory === "Tous"
    ? productList
    : productList.filter(
        (product) => product.category === selectedCategory
      );

  const deleteproduct = (product) => {
    setProductList((prev) => prev.filter((item) => item.id !== product.id));
  };

  // ➕ Ajouter au panier 
  const addToCart = (product, quantity) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);

      if (existing) {
        return prev.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + quantity }
            : p
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  // 🗑️ Supprimer produit
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 💰 Calcul total
  const getTotal = () => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  return (
    <div>
      <h1>Produits</h1>
        <div className="category">
        <button
          className="filter-btn"
          onClick={() => setSelectedCategory("Tous")}
        >
          Tous
        </button>

        <button
          className="filter-btn"
          onClick={() => setSelectedCategory("Informatique")}
        >
          Informatique
        </button>

        <button
          className="filter-btn"
          onClick={() => setSelectedCategory("Téléphone")}
        >
          Téléphone
        </button>

        <button
          className="filter-btn"
          onClick={() => setSelectedCategory("Accessoires")}
        >
          Accessoires
        </button>
        </div>
      <div>
      </div>
      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={addToCart}
            deleteproduct={deleteproduct}
          />
        ))}
      </div>

      <Cart
        cart={cart}
        onRemove={removeFromCart}
        total={getTotal()}
      />
    </div>
  );
}





