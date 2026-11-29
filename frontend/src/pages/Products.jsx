import { useState, useEffect } from 'react';
import Card from '../components/Card';
import Marquee from '../components/Marquee';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
    <Marquee></Marquee>
      <h1 className="heading">Our Products</h1>

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products available.</p>}

      <div className="products-container">
        {products.map((product) => (
          <Card
            key={product._id}
            id={product._id}
            image={product.image}
            title={product.title}
            description={product.description}
            price={product.price}
            buttonText={product.buttonText}
          />
        ))}
      </div>
    </>
  );
}

export default Products;