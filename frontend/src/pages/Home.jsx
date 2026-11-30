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

      <main className="mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-8">
        <h1 className="my-9 text-center text-[clamp(26px,4vw,36px)] font-semibold tracking-[-0.04em] text-neutral-950">
          Welcome to La Belle Étoffe
        </h1>

        {search && (
          <h2 className="mb-3 text-center text-[17px] font-medium text-neutral-700">
            Search Results for "{search}"
          </h2>
        )}

        {loading && <p className="mb-3 text-center text-neutral-600">Loading products...</p>}

        {error && <p className="mb-3 text-center text-red-700">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="mb-3 text-center text-neutral-600">No products found.</p>
        )}

        <div className="grid grid-cols-2 gap-3 py-5 pb-14 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-[22px]">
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
      </main>
    </>
  );
}

export default Home;
