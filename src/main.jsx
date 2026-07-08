import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'
import NotFound from './components/NotFound.jsx'

const router = createBrowserRouter([
  {path : '/', element : <App/>, errorElement: <NotFound/>},
  {path : '/products', element: <ProductList/>},
  {path : '/cart' , element : <Cart/>}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    {/* <App /> */}
  </StrictMode>,
)


