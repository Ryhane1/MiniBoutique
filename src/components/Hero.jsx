 
const Hero = () => {



  return (
    <section className="hero">
      <div className="hero-text">
      <h1>Ryhane</h1>
      <p>Welcome to our website, Ryhane!</p>
      <button>Get Started</button>
      {/* {
            products.map((product) => (
              <Card key={product.id} product={product}/>
            ))
      } */}
      </div>
      <img src="/image/hero.jpeg" alt="Hero-Image" />

    </section>

  )
}

export default Hero