// import products from "./products.json";
import { useState } from "react";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

export default function ProductList({products} ) {
    
  const [cart , setCart] = useState([]);
  const [category, setCategory] = useState("Tous");
  const [productList , setProductList] = useState(products);

  const filterPro =
    category === "Tous"
    ? productList
    : productList.filter((product) =>  product.category=== category);

  
  const deleteprod = (product) => {
    setProductList((prev)=> prev.filter(
    (p) => p.id != product.id 
  ))};

  const addCart = (product,quantity) =>{
    setCart((prev) => {
      const existing = prev.find((p)=> p.id === product.id)
      if(existing){
        return prev.map((p)=> p.id === product.id
        ? {...p, quantity : p.quantity + quantity}
        : p)
      }
      return [... prev, {...product,quantity}]
    })
  };

  const removeCart = (id) =>{
    setCart((prev) => prev.filter((item)=> item.id !== id) )
  };

  const getTotal = () => {
    return cart.reduce((total, item)=> total + item.price * item.quantity, 0 );
  }
return (

    <div>
      <h1>Produits</h1>
      <div className="category" >
          <button 
          className="btn-filter"
          onClick={()=> setCategory("Tous")}>
            Tous
          </button>
          <button
          className="btn-filter"
          onClick={()=> setCategory("Informatique")}>
            Informatique
          </button>
          <button
          className="btn-filter"
          onClick={() => setCategory("Téléphone")}>
            Téléphone
          </button>
          <button
          className="btn-filter" 
          onClick={()=> setCategory("Accessoires")}>
            Accessoires
          </button>
      </div>
      <div className="hero">
          <div className="grid">
            {filterPro.map((product)=>
              <ProductCard 
              key={product.id}
              product={product}
              onAdd={addCart}
              deleteproduct={deleteprod}/>
            )}
          </div>
          <Cart
          cart={cart}
          onRemove={removeCart}
          total={getTotal()}
          />
      </div>    
    </div>
)




























}





