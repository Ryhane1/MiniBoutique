import { useState } from "react";

export default function ProductCard({ product, onAdd , deleteproduct }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="card">
      <img src={product.image} alt={product.name} width="150" />

      <h3>{product.name}</h3>
      <p>{product.price} DH</p>

      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
      />
      <button className="add-to-cart-button" onClick={() => onAdd(product, qty)}>
        Ajouter au panier
      </button>
      <button className="delete" onClick={() => deleteproduct(product)}>
        🗑️ Supprimer
      </button>
    </div>
  );
}