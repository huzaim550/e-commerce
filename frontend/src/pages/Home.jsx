import Card from "../components/Card";
import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Marquee from "../components/Marquee";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const url = search
          ? `http://localhost:3000/api/products/search?query=${encodeURIComponent(search)}`
          : 'http://localhost:3000/api/products';

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();
        setProducts(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return (
    <>
      <Marquee />

      <h1 className="heading">
        Welcome to La Belle Étoffe
      </h1>

      {search && <h2>Search Results for "{search}"</h2>}

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products found.</p>
      )}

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

export default Home;
