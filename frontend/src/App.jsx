import { useState, useEffect } from 'react';
import './App.css';
import Card from './components/Card';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="logo">MyWebsite</div>

        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </nav>

      {categories.map((category, index) => (
        <div key={index}>{category}</div>
      ))}

      {products.map((product) => (
        <Card
          key={product.id}
          title={product.title}
          description={product.description}
          buttonText={product.buttonText}
        />
      ))}
    </>
  );
}

export default App;