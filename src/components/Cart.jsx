
export default function Cart({ cart, onRemove, total }) {
  return (
    <div className="cart">
      <h2>Panier</h2>

      {cart.length === 0 && <p>Panier vide</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <p>
            {item.name} x {item.quantity}
          </p>

          <p>{item.price * item.quantity} DH</p>

          <button onClick={() => onRemove(item.id)}>
            🗑️ Supprimer
          </button>
        </div>
      ))}

      <hr />

      <h3>Total : {total} DH</h3>
    </div>
  );
}