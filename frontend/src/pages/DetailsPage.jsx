import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/useCart';

export const DetailsPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`http://localhost:3000/api/products/${id}`);

        if (!response.ok) {
          throw new Error('Failed to fetch product details');
        }

        setProduct(await response.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    navigate('/checkout', {
      state: {
        checkoutFrom: 'buy-now',
        items: [{
          id: product._id,
          title: product.title,
          image: product.image,
          price: product.price,
          quantity: 1
        }]
      }
    });
  };

  if (loading) return <p className="details-status">Loading product details...</p>;
  if (error) return <p className="details-status error">{error}</p>;
  if (!product) return <p className="details-status">Product not found.</p>;

  return (
    <main className="details-page">
      <Link className="details-back" to="/products">← Back to Products</Link>

      <section className="details-card">
        <img src={product.image} alt={product.title} />

        <div className="details-content">
          <h1>{product.title}</h1>
          <p className="details-description">{product.description}</p>
          <p className="details-price">Rs. {product.price}</p>
          <div className="details-actions">
            <button className="details-button" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="details-button" onClick={handleBuyNow}>
              {product.buttonText || 'Buy Now'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
