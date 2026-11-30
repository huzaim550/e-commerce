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
      <Marquee />
      <main className="mx-auto w-full max-w-[1440px] px-4 pb-14 sm:px-8">
        <h1 className="my-9 text-center text-[clamp(26px,4vw,36px)] font-semibold tracking-[-0.04em] text-neutral-950">
          Our Products
        </h1>

        {loading && <p className="mb-3 text-center text-neutral-600">Loading products...</p>}
        {error && <p className="mb-3 text-center text-red-700">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="mb-3 text-center text-neutral-600">No products available.</p>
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

export default Products;