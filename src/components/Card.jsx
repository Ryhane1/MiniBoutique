


const Card = ({product}) => {

  return (
    <div className="card">
        <img src={product.image} alt={product.name} />
        <h1>{product.name}</h1>
        <span> {product.price} </span>
        <p>{product.category}</p>
        <span> 1 </span>
    </div>
  )
}

export default Card