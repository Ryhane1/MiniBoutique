import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import productsData from "./products.json";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";

import AddProduct from "./pages/AddProduct";
import NotFound from "./pages/NotFound";

function App() {

    const [products, setProducts] = useState(productsData);

    const addProduct = (product) => {
        setProducts([...products, product]);
    }

    return (
        <>
            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<ProductList products={products} />}
                />

                <Route
                    path="/add"
                    element={<AddProduct addProduct={addProduct} />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>

        </>
    )

}

export default App;