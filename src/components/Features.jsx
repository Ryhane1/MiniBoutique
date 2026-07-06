import Card from './Card'

const Features = ({products}) => {
  return (
    <section className="Features">
    <h2 className="Features-text">Features</h2>
    <div className="Features-cards">
    {products.map((product) => (
      <Card key={product.id} product={product}/>
    ))}
    </div>
    </section>
  )
}

export default Features