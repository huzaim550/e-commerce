import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

function Cart() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-6">
      <h1 className="my-9 text-center text-[clamp(26px,4vw,36px)] font-semibold tracking-[-0.04em] text-neutral-950">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="border border-neutral-800 bg-white px-6 py-12 text-center">
          <p className="leading-relaxed text-neutral-600">Your cart is empty.</p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center justify-center border border-neutral-950 bg-neutral-950 px-5 py-2.5 text-white hover:bg-white hover:text-neutral-950"
            to="/products"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-[22px] lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
          <div className="min-w-0 border border-neutral-300 bg-white p-4 sm:p-5">
            {items.map((item) => (
              <article
                className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3 border-b border-neutral-200 py-4 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[90px_minmax(0,1fr)_auto] sm:gap-4"
                key={item.id}
              >
                <img
                  className="size-16 bg-neutral-100 object-contain sm:size-[90px]"
                  src={item.image}
                  alt={item.title}
                />

                <div className="min-w-0">
                  <h2 className="mb-1.5 break-words text-[17px] font-semibold">{item.title}</h2>
                  <p className="text-sm text-neutral-700">Rs. {item.price}</p>

                  <div className="my-2.5 inline-flex items-center gap-3">
                    <button
                      className="grid size-8 place-items-center border border-neutral-800 bg-white px-2 text-neutral-950 hover:bg-neutral-100"
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease ${item.title} quantity`}
                    >−</button>
                    <span className="min-w-4 text-center">{item.quantity}</span>
                    <button
                      className="grid size-8 place-items-center border border-neutral-800 bg-white px-2 text-neutral-950 hover:bg-neutral-100"
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase ${item.title} quantity`}
                    >+</button>
                  </div>

                  <button
                    type="button"
                    className="min-h-8 border border-neutral-800 px-2.5 py-1.5 text-sm text-red-800 hover:bg-neutral-100"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong className="col-start-2 text-sm font-bold text-neutral-950 sm:col-auto">
                  Rs. {item.price * item.quantity}
                </strong>
              </article>
            ))}
          </div>

          <aside className="h-fit min-w-0 border border-neutral-300 bg-white p-5">
            <h2 className="mb-5 text-lg font-semibold text-neutral-900">Order Summary</h2>
            <div className="my-3.5 flex justify-between gap-3 leading-relaxed">
              <span className="text-neutral-700">Total</span>
              <strong className="font-bold text-neutral-950">Rs. {cartTotal}</strong>
            </div>
            <Link
              className="mt-5 block w-full border border-neutral-950 bg-neutral-950 px-4 py-3 text-center text-white transition-colors hover:bg-white hover:text-neutral-950"
              to="/checkout"
              state={{ items, checkoutFrom: 'cart' }}
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;
