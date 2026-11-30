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
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <div className="border border-neutral-800 bg-white px-6 py-12 text-center">
          <h1 className="text-2xl font-semibold text-neutral-950 sm:text-3xl">Order placed successfully!</h1>
          <p className="mt-3 leading-relaxed text-neutral-600">Thank you for your purchase.</p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center justify-center border border-neutral-950 bg-neutral-950 px-5 py-2.5 text-white hover:bg-white hover:text-neutral-950"
            to="/products"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="my-9 text-center text-3xl font-semibold text-neutral-950">Your checkout is empty</h1>
        <div className="text-center">
          <Link
            className="inline-flex min-h-11 items-center justify-center border border-neutral-950 bg-neutral-950 px-5 py-2.5 text-white hover:bg-white hover:text-neutral-950"
            to="/products"
          >
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
      <h1 className="my-9 text-center text-[clamp(26px,4vw,36px)] font-semibold tracking-[-0.04em] text-neutral-950">
        Checkout
      </h1>

      <div className="grid items-start gap-[22px] lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        <form
          className="flex min-w-0 flex-col gap-3 border border-neutral-300 bg-white p-4 sm:p-5"
          onSubmit={placeOrder}
        >
          <h2 className="my-1 text-lg font-semibold">Delivery Details</h2>
          <input
            className="min-h-11 w-full border border-neutral-300 px-3 py-2.5 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
            name="name"
            placeholder="Full name"
            required
          />
          <input
            className="min-h-11 w-full border border-neutral-300 px-3 py-2.5 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
            name="phone"
            placeholder="Phone number"
            required
          />
          <input
            className="min-h-11 w-full border border-neutral-300 px-3 py-2.5 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
            name="email"
            type="email"
            placeholder="Email address"
            required
          />
          <textarea
            className="min-h-[110px] w-full resize-y border border-neutral-300 px-3 py-2.5 outline-offset-2 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-900"
            name="address"
            placeholder="Delivery address"
            required
          />

          <h2 className="mt-4 text-lg font-semibold">Payment Method</h2>
          <label className="flex items-center gap-2 text-neutral-700">
            <input className="accent-neutral-950" type="radio" name="payment" value="cash" defaultChecked />
            Cash on Delivery
          </label>

          <button
            className="mt-5 w-full border border-neutral-950 bg-neutral-950 px-4 py-3 text-center text-white transition-colors hover:bg-white hover:text-neutral-950"
            type="submit"
          >
            Place Order — Rs. {total}
          </button>
        </form>

        <aside className="h-fit min-w-0 border border-neutral-300 bg-white p-4 sm:p-5">
          <h2 className="mb-5 text-lg font-semibold text-neutral-900">Order Summary</h2>
          {items.map((item) => (
            <div className="my-3.5 flex justify-between gap-3 border-b border-neutral-200 pb-3 text-sm leading-relaxed" key={item.id}>
              <span className="break-words">{item.title} × {item.quantity}</span>
              <strong className="shrink-0">Rs. {item.price * item.quantity}</strong>
            </div>
          ))}
          <div className="my-3.5 flex justify-between gap-3 leading-relaxed">
            <span>Total</span>
            <strong>Rs. {total}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
