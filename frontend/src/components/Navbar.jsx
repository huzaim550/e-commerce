import { NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../context/useCart';

function Navbar() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const { cartCount } = useCart();
  const navigate = useNavigate();
  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 text-sm transition-colors ${
      isActive ? 'text-neutral-300' : 'text-white hover:text-neutral-300'
    }`;

  // Live search with 300ms debounce
  useEffect(() => {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:3000/api/products/search?query=${encodeURIComponent(trimmedSearch)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Search failed');
        }

        const data = await response.json();
        setResults(data);

      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error);
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [search]);

  // Search button or Enter key
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) return;

    navigate(`/?search=${encodeURIComponent(trimmedSearch)}`);

    setSearch('');
    setResults([]);
  };

  // Select a product from suggestions
  const handleProductClick = (product) => {
    navigate(`/?search=${encodeURIComponent(product.title)}`);

    setSearch('');
    setResults([]);
  };

  return (
    <nav className="relative z-20 flex flex-col items-center justify-between gap-4 bg-neutral-950 px-5 py-4 text-white min-[901px]:flex-row min-[901px]:px-[5vw]">
      <div className="shrink-0 text-[21px] font-bold tracking-wide">La Belle Étoffe</div>

      <ul className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-3 min-[901px]:w-auto min-[901px]:justify-end min-[901px]:gap-x-[clamp(12px,2vw,26px)]">
        <li><NavLink className={navLinkClass} to="/">Home</NavLink></li>
        <li><NavLink className={navLinkClass} to="/products">Products</NavLink></li>
        <li><NavLink className={navLinkClass} to="/about">About</NavLink></li>
        <li><NavLink className={navLinkClass} to="/admin">Admin</NavLink></li>

        <li className="relative">
          <form onSubmit={handleSearch} className="flex gap-1.5">
            <input
              type="search"
              placeholder="Search Products..."
              aria-label="Search products"
              value={search}
              className="min-w-[120px] w-[min(58vw,240px)] border border-neutral-500 bg-white px-3 py-2 text-sm text-neutral-950 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-white min-[901px]:w-[min(24vw,220px)]"
              onChange={(e) => {
                setSearch(e.target.value);
                if (!e.target.value.trim()) {
                  setResults([]);
                  setLoading(false);
                }
              }}
            />

            <button
              className="border border-white px-3 py-2 text-sm transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              type="submit"
            >
              Search
            </button>
          </form>

          {/* Search Suggestions */}
          {search.trim() && (
            <div className="absolute right-0 top-[calc(100%+8px)] z-30 max-h-[360px] w-[min(320px,90vw)] overflow-y-auto border border-neutral-800 bg-white text-neutral-950 shadow-xl">

              {loading && <p className="p-3.5 text-sm text-neutral-600">Searching...</p>}

              {!loading && results.length > 0 && (
                results.slice(0, 5).map((product) => (
                  <div
                    key={product._id}
                    className="flex cursor-pointer items-center gap-3 border-b border-neutral-200 p-3 last:border-0 hover:bg-neutral-100"
                    onClick={() => handleProductClick(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="size-[52px] shrink-0 object-cover"
                    />

                    <div>
                      <h4 className="mb-1 text-[13px] font-semibold">{product.title}</h4>
                      <p className="text-xs text-neutral-600">Rs. {product.price}</p>
                    </div>
                  </div>
                ))
              )}

              {!loading && results.length === 0 && (
                <p className="p-3.5 text-sm text-neutral-600">No products found!</p>
              )}

            </div>
          )}
        </li>

        {/* Cart Link */}
        <li>
          <NavLink className={navLinkClass} to="/cart">
            Cart
            {cartCount > 0 && (
              <span className="inline-grid size-5 place-items-center rounded-full border border-white px-1 text-[11px] leading-none">
                {cartCount}
              </span>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
