import { useState } from "react";
import productsData from "./data/products";
import ProductList from "./components/ProductList";
import SearchFilter from "./components/SearchFilter";


const App = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Added to Cart");
  };

  const filteredProducts = productsData.filter((product) => {
    return (
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || product.category === category)
    );
  });

  return (
    <div className="container">
      <h1>Product List</h1>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />
      <ProductList products={filteredProducts} addToCart={addToCart} />
      <h3>Cart Items: {cart.length}</h3>
    </div>
  );
};

export default App;
