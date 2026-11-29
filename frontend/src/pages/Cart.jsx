import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

function Cart() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main className="cart-page">
      <h1 className="heading">Your Cart</h1>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link className="details-button" to="/products">Browse Products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h2>{item.title}</h2>
                  <p>Rs. {item.price}</p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease ${item.title} quantity`}
                    >−</button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase ${item.title} quantity`}
                    >+</button>
                  </div>

                  <button
                    type="button"
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong>Rs. {item.price * item.quantity}</strong>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total</span>
              <strong>Rs. {cartTotal}</strong>
            </div>
            <Link className="checkout-button" to="/checkout" state={{ items, checkoutFrom: 'cart' }}>
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
