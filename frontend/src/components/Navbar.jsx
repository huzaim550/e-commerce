import { NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../context/useCart';

function Navbar() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const { cartCount } = useCart();
  const navigate = useNavigate();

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
    <nav className="navbar">
      <div className="logo">La Belle Étoffe</div>

      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/products">Products</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/admin">Admin</NavLink></li>

        <li className="search-wrapper">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="search"
              placeholder="Search Products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (!e.target.value.trim()) {
                  setResults([]);
                  setLoading(false);
                }
              }}
            />

            <button type="submit">Search</button>
          </form>

          {/* Search Suggestions */}
          {search.trim() && (
            <div className="search-dropdown">

              {loading && <p>Searching...</p>}

              {!loading && results.length > 0 && (
                results.slice(0, 5).map((product) => (
                  <div
                    key={product._id}
                    className="search-result"
                    onClick={() => handleProductClick(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                    />

                    <div>
                      <h4>{product.title}</h4>
                      <p>Rs. {product.price}</p>
                    </div>
                  </div>
                ))
              )}

              {!loading && results.length === 0 && (
                <p>No products found!</p>
              )}

            </div>
          )}
        </li>

        {/* Cart Link */}
        <li>
          <NavLink to="/cart">
            Cart
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
