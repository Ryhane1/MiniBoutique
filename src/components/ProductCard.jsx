import { useState } from "react";

export default function ProductCard({ product, onAdd , deleteproduct }) {
  const [qty, setQty] = useState(1);
  // const [conf , setconf] = useState("")

  // const confirm = (product)=>{
  //   conf === "oui"
  //   ? deleteprod(product)
  //   :;
  //   return(
  //     <button onClick={() => setconf= ("oui")} >oui</button>
  //   )

  // }
  const confirm = () => {
    const ok = window.confirm(
      `Voulez-vous vraiment supprimer "${product.name}" ?`
    );

    if (ok) {
      deleteproduct(product);
    }
  };

    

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
      <button className="delete" onClick={() => confirm()}>
        🗑️ Supprimer
      </button>
    </div>
  );
}