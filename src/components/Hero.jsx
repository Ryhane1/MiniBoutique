import { useState } from "react";
import Cart from "./Cart";
import ProductList from "./ProductList";


const Hero = (products) => {
    const [cart , setCart] = useState([]);
    

  const removeCart = (id) =>{
    setCart((prev) => prev.filter((item)=> item.id !== id) )
  };

  const getTotal = () => {
    return cart.reduce((total, item)=> total + item.price * item.quantity, 0 );
  }

  return (
    <div className="herox">
        <ProductList products={products}/>
        <Cart
            cart={cart}
            onRemove={removeCart}
            total={getTotal()}
        />
    </div>
  )
}

export default Hero