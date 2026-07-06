
import products from './products.json'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  // const [productList, setProductList] = useState(products)

  return (
    <>
      <Navbar />
      <ProductList products={products} />
      
     
    </>
  )
}

export default App
