
import Card from "../components/Card";
import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Marquee from "../components/Marquee";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const url = search
          ? `http://localhost:3000/api/products/search?query=${encodeURIComponent(search)}`
          : "http://localhost:3000/api/products";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search]);

  return (
    <>
      <Marquee />

      <main className="mx-auto min-h-screen w-full max-w-[1440px] px-4 pb-16 sm:px-8">

        {/* Page Heading */}
        <section className="py-8 text-center sm:py-12">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-500 sm:text-xs">
            Discover Our Collection
          </p>

          <h1 className="text-[clamp(26px,4vw,42px)] font-semibold tracking-[-0.045em] text-neutral-950">
            Welcome to La Belle Étoffe
          </h1>

          <div className="mx-auto mt-5 h-px w-16 bg-neutral-900" />

          <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-neutral-500 sm:text-sm">
            Explore our collection and discover pieces selected to bring
            elegance and style to your everyday life.
          </p>
        </section>

        {/* Search Heading */}
        {search && (
          <section className="mb-6 border-y border-neutral-200 py-4">
            <p className="text-center text-xs uppercase tracking-widest text-neutral-500">
              Search Results
            </p>
            <h2 className="mt-1 text-center text-lg font-semibold text-neutral-950">
              "{search}"
            </h2>
          </section>
        )}

        {/* Products Header */}
        {!loading && !error && products.length > 0 && (
          <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-3">
            <h2 className="text-sm font-semibold text-neutral-900 sm:text-base">
              {search ? "Matching Products" : "Our Collection"}
            </h2>

            <span className="text-[10px] text-neutral-500 sm:text-xs">
              {products.length} Products
            </span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden border border-neutral-200"
              >
                <div className="aspect-square bg-neutral-200" />
                <div className="space-y-3 p-3 sm:p-4">
                  <div className="h-4 w-3/4 bg-neutral-200" />
                  <div className="h-3 w-full bg-neutral-200" />
                  <div className="h-8 w-full bg-neutral-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mx-auto my-12 max-w-md border border-red-200 bg-red-50 px-5 py-8 text-center">
            <h2 className="text-lg font-semibold text-red-800">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold text-neutral-900">
              No Products Found
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              {search
                ? "Try searching with a different product name."
                : "There are currently no products available."}
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 items-stretch gap-3 py-5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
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
        )}

      </main>
    </>
  );
}

export default Home;
