
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/useCart";
import { ShoppingCart } from "lucide-react";
function Navbar() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { cartCount } = useCart();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const navLinkClass = ({ isActive }) =>
    `relative text-xs font-medium tracking-wide transition-colors duration-200 sm:text-sm ${isActive
      ? "text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-white"
      : "text-neutral-400 hover:text-white"
    }`;

  // Live search with debounce
  useEffect(() => {
    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setResults([]);
      setLoading(false);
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
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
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

  // Submit search
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) return;

    navigate(`/?search=${encodeURIComponent(trimmedSearch)}`);

    setSearch("");
    setResults([]);
    setShowSuggestions(false);
  };

  // Select product suggestion
  const handleProductClick = (product) => {
    navigate(`/?search=${encodeURIComponent(product.title)}`);

    setSearch("");
    setResults([]);
    setShowSuggestions(false);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close suggestions with Escape
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 text-white shadow-md">

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-4 py-4 sm:px-8 min-[901px]:flex-row">

        {/* Brand */}
        <NavLink
          to="/"
          className="shrink-0 text-xl font-bold tracking-[0.08em] text-white transition-opacity hover:opacity-80 sm:text-2xl"
        >
          La Belle Étoffe
        </NavLink>

        {/* Navigation */}
        <ul className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-3 min-[901px]:w-auto min-[901px]:justify-end min-[901px]:gap-x-6">

          <li>
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          </li>

          {/* Search */}
          <li ref={searchRef} className="relative w-full sm:w-auto">
            <form
              onSubmit={handleSearch}
              className="flex w-full gap-1.5 sm:w-auto"
            >
              <input
                type="search"
                placeholder="Search products..."
                aria-label="Search products"
                aria-expanded={showSuggestions && search.trim().length > 0}
                value={search}
                onKeyDown={handleKeyDown}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                className="min-w-0 flex-1 border border-neutral-600 bg-white px-3 py-2 text-xs text-neutral-950 outline-none placeholder:text-neutral-500 focus:border-white focus:ring-1 focus:ring-white sm:w-[190px] sm:flex-none sm:text-sm"
              />

              <button
                type="submit"
                className="border border-white bg-white px-3 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-neutral-300 sm:text-sm"
              >
                Search
              </button>
            </form>

            {/* Suggestions */}
            {showSuggestions && search.trim() && (
              <div className="absolute left-0 top-[calc(100%+8px)] z-50 max-h-[360px] w-full min-w-[280px] overflow-y-auto border border-neutral-200 bg-white text-neutral-950 shadow-xl sm:left-auto sm:right-0 sm:w-[340px]">

                {loading && (
                  <p className="p-4 text-center text-sm text-neutral-500">
                    Searching products...
                  </p>
                )}

                {!loading && results.length > 0 && (
                  <>
                    <p className="border-b border-neutral-200 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                      Suggested Products
                    </p>

                    {results.slice(0, 5).map((product) => (
                      <button
                        key={product._id}
                        type="button"
                        onClick={() => handleProductClick(product)}
                        className="flex w-full items-center gap-3 border-b border-neutral-100 p-3 text-left transition-colors last:border-0 hover:bg-neutral-100"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="size-12 shrink-0 bg-neutral-100 object-contain"
                        />

                        <div className="min-w-0 flex-1">
                          <h4 className="line-clamp-1 text-xs font-semibold text-neutral-900 sm:text-sm">
                            {product.title}
                          </h4>

                          <p className="mt-1 text-xs text-neutral-500">
                            Rs. {Number(product.price).toLocaleString("en-PK")}
                          </p>
                        </div>

                        <span className="text-lg text-neutral-400">
                          →
                        </span>
                      </button>
                    ))}
                  </>
                )}

                {!loading && results.length === 0 && (
                  <p className="p-4 text-center text-sm text-neutral-500">
                    No products found.
                  </p>
                )}
              </div>
            )}
          </li>

          {/* Cart */}
          <li>
            <NavLink
              to="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className={({ isActive }) =>
                `flex items-center gap-2 text-xs font-medium transition-colors sm:text-sm ${isActive
                  ? "text-white"
                  : "text-neutral-400 hover:text-white"
                }`
              }
            >
              <span className="relative">
                <ShoppingCart
                  size={21}
                  strokeWidth={1.8}
                  className="transition-transform duration-200 hover:scale-110"
                />

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 grid size-[17px] place-items-center rounded-full bg-white text-[10px] font-bold text-neutral-950 ring-2 ring-neutral-950">
                    {cartCount}
                  </span>
                )}
              </span>

              <span>Cart</span>
            </NavLink>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
