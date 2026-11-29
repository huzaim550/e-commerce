import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/useCart';

function Checkout() {
  const location = useLocation();
  const { items: cartItems, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const items = location.state?.items || cartItems;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = (event) => {
    event.preventDefault();

    if (location.state?.checkoutFrom === 'cart') {
      clearCart();
    }

    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className="checkout-page">
        <div className="order-success">
          <h1>Order placed successfully!</h1>
          <p>Thank you for your purchase.</p>
          <Link className="details-button" to="/products">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <h1>Your checkout is empty</h1>
        <Link className="details-button" to="/products">Browse Products</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1 className="heading">Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Delivery Details</h2>
          <input name="name" placeholder="Full name" required />
          <input name="phone" placeholder="Phone number" required />
          <input name="email" type="email" placeholder="Email address" required />
          <textarea name="address" placeholder="Delivery address" required />

          <h2>Payment Method</h2>
          <label className="payment-option">
            <input type="radio" name="payment" value="cash" defaultChecked />
            Cash on Delivery
          </label>

          <button className="place-order-button" type="submit">
            Place Order — Rs. {total}
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>
          {items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>{item.title} × {item.quantity}</span>
              <strong>Rs. {item.price * item.quantity}</strong>
            </div>
          ))}
          <div className="summary-row">
            <span>Total</span>
            <strong>Rs. {total}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
