
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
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

        const response = await fetch(
          `http://localhost:3000/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Unable to load product details.');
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
    toast.success(`${product.title} added to cart`);
  };

  const handleBuyNow = () => {
    navigate('/checkout', {
      state: {
        checkoutFrom: 'buy-now',
        items: [
          {
            id: product._id,
            title: product.title,
            image: product.image,
            price: product.price,
            quantity: 1
          }
        ]
      }
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4 px-8 py-[30px] text-center">
        <div className="size-[38px] animate-spin rounded-full border-[3px] border-neutral-200 border-t-neutral-700 motion-reduce:animate-none"></div>
        <p className="text-sm text-neutral-600">Preparing your product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4 px-8 py-[30px] text-center">
        <span className="grid size-[55px] place-items-center rounded-full border border-neutral-300 text-2xl">!</span>
        <h2 className="text-[25px] font-semibold">Something went wrong</h2>
        <p className="text-sm text-neutral-600">{error}</p>
        <Link
          to="/products"
          className="mt-2.5 bg-neutral-900 px-[22px] py-[13px] text-xs text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-4 px-8 py-[30px] text-center">
        <span className="grid size-[55px] place-items-center rounded-full border border-neutral-300 text-2xl">?</span>
        <h2 className="text-[25px] font-semibold">Product not found</h2>
        <p className="text-sm text-neutral-600">The product you're looking for doesn't exist.</p>
        <Link
          to="/products"
          className="mt-2.5 bg-neutral-900 px-[22px] py-[13px] text-xs text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-5 pb-[35px] sm:px-[22px] sm:py-[25px] sm:pb-[45px] lg:px-[35px] lg:py-[30px] lg:pb-[55px] min-[1280px]:px-[65px] min-[1280px]:pt-[35px] min-[1280px]:pb-[70px]">

      {/* Breadcrumb */}
      <div className="mb-[25px] flex flex-wrap items-center gap-2 text-[10px] tracking-[0.4px] text-neutral-400 md:mb-[38px] md:gap-3 md:text-xs">
        <Link className="text-neutral-500 transition-colors hover:text-neutral-950" to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link className="text-neutral-500 transition-colors hover:text-neutral-950" to="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-neutral-900">
          {product.title}
        </span>
      </div>

      {/* Product Section */}
      <section className="grid grid-cols-1 items-center gap-[38px] min-[769px]:grid-cols-[1.1fr_0.9fr] min-[769px]:gap-[45px] min-[1051px]:gap-[85px]">

        {/* Product Image */}
        <div className="w-full">
          <div className="group relative flex min-h-[320px] items-center justify-center overflow-hidden bg-neutral-100 p-[25px] sm:min-h-[420px] sm:p-[35px] md:min-h-[480px] min-[769px]:p-[35px] min-[1051px]:min-h-[570px] min-[1051px]:p-[55px]">
            <span aria-hidden="true" className="absolute size-[230px] rounded-full bg-white/55 sm:size-[350px]"></span>
            <span aria-hidden="true" className="absolute left-[22px] top-[22px] size-[22px] border-l border-t border-neutral-500 opacity-50"></span>
            <span aria-hidden="true" className="absolute right-[22px] top-[22px] size-[22px] border-r border-t border-neutral-500 opacity-50"></span>
            <span aria-hidden="true" className="absolute bottom-[22px] left-[22px] size-[22px] border-b border-l border-neutral-500 opacity-50"></span>
            <span aria-hidden="true" className="absolute bottom-[22px] right-[22px] size-[22px] border-b border-r border-neutral-500 opacity-50"></span>

            <img
              src={product.image}
              alt={product.title}
              className="relative z-10 h-[250px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.045] min-[481px]:h-[330px] min-[769px]:h-[360px] min-[1051px]:h-[440px] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />

            <div className="absolute bottom-5 left-[25px] right-[25px] z-10 flex justify-between text-[9px] font-bold tracking-[1.5px] text-neutral-500">
              <span>PRODUCT VIEW</span>
              <span>01 / 01</span>
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div className="flex w-full flex-col">

          <div className="mb-5 flex items-center gap-2.5 text-[10px] font-bold tracking-[2px] text-neutral-500 min-[769px]:mb-[30px]">
            <span className="h-px w-[30px] bg-neutral-700"></span>
            PRODUCT INFORMATION
          </div>

          <div>
            <h1 className="mb-[17px] max-w-[600px] break-words text-[32px] font-bold leading-[1.12] tracking-[-1px] min-[481px]:text-[38px] min-[769px]:text-[clamp(34px,4vw,54px)] min-[769px]:tracking-[-1.8px]">
              {product.title}
            </h1>
            <p className="text-sm leading-relaxed text-neutral-500">
              Thoughtfully selected. Made for everyday living.
            </p>
          </div>

          <div className="my-[22px] h-px w-full bg-neutral-200 min-[769px]:my-[27px]"></div>

          <div>
            <h3 className="mb-[13px] text-sm font-bold">About this product</h3>
            <p className="max-w-[500px] break-words text-[13px] leading-[1.9] text-neutral-500 sm:text-sm">
              {product.description}
            </p>
          </div>

          <div className="my-[22px] h-px w-full bg-neutral-200 min-[769px]:my-[27px]"></div>

          {/* Price */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="mb-2.5 block text-[10px] font-bold tracking-[1.7px] text-neutral-400">OUR PRICE</span>
              <div className="text-[30px] font-bold tracking-tight sm:text-[37px]">
                <span className="mr-2 text-xl font-medium">Rs.</span>
                {Number(product.price).toLocaleString('en-PK')}
              </div>
            </div>

            <span className="pb-2 text-[11px] text-neutral-400">
              Final product price
            </span>
          </div>

          {/* Actions */}
          <div className="mt-[27px] grid grid-cols-2 gap-3 max-[480px]:grid-cols-1 max-[480px]:gap-2.5">
            <button
              className="group flex min-h-[53px] items-center justify-between border border-neutral-900 bg-neutral-900 px-5 py-3.5 text-[13px] font-bold text-white transition-colors hover:border-neutral-700 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 min-[481px]:min-h-[57px]"
              onClick={handleAddToCart}
            >
              <span>Add to Cart</span>
              <span className="text-[19px] transition-transform group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">↗</span>
            </button>

            <button
              className="min-h-[53px] border border-neutral-900 bg-transparent px-[18px] py-3.5 text-[13px] font-bold text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 min-[481px]:min-h-[57px]"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>

          {/* Extra Information */}
          <div className="mt-[35px] grid grid-cols-1 gap-[18px] min-[481px]:grid-cols-2 min-[481px]:gap-5 min-[769px]:grid-cols-1 min-[769px]:gap-[15px] min-[1051px]:grid-cols-2">

            <div className="flex items-center gap-[13px]">
              <span className="grid size-[39px] shrink-0 place-items-center rounded-full border border-neutral-200 text-[17px]">↗</span>
              <div>
                <h4 className="mb-1 text-[11px] font-semibold">Easy Checkout</h4>
                <p className="text-[10px] leading-snug text-neutral-400">A simple purchasing experience</p>
              </div>
            </div>

            <div className="flex items-center gap-[13px]">
              <span className="grid size-[39px] shrink-0 place-items-center rounded-full border border-neutral-200 text-[17px]">◇</span>
              <div>
                <h4 className="mb-1 text-[11px] font-semibold">Secure Shopping</h4>
                <p className="text-[10px] leading-snug text-neutral-400">Shop with confidence</p>
              </div>
            </div>

          </div>

          <div className="mt-[35px] flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5 max-[480px]:flex-col max-[480px]:items-start">
            <span className="text-[9px] font-bold tracking-[1.3px] text-neutral-400">NEED SOMETHING ELSE?</span>
            <Link className="text-[11px] font-bold text-neutral-900 hover:text-neutral-500" to="/products">
              Discover more products →
            </Link>
          </div>

        </div>
      </section>

      {/* Bottom Brand Section */}
      <section className="mt-[55px] flex flex-col items-start justify-between gap-6 bg-neutral-900 px-[22px] py-[30px] text-white sm:mt-[85px] sm:flex-row sm:items-center sm:px-12 sm:py-[42px]">
        <div>
          <span className="text-[9px] font-bold tracking-[2px] text-neutral-400">THE COLLECTION</span>
          <h2 className="mt-3 text-[25px] font-semibold tracking-tight sm:text-[clamp(22px,3vw,32px)]">
            Find something you'll love.
          </h2>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-5 whitespace-nowrap border border-neutral-500 px-5 py-[15px] text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Explore Collection <span>↗</span>
        </Link>
      </section>

    </main>
  );
};
