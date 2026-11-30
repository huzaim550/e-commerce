
import { Link } from 'react-router-dom';

function Card({ id, title, description, price, buttonText, image }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden border-[1.5px] border-neutral-300 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-neutral-950 hover:shadow-lg">

      {/* Product Image */}
      <Link
        to={`/products/${id}`}
        className="overflow-hidden bg-neutral-100 p-1.5 sm:p-2"
      >
        <img
          className="aspect-square w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          src={image}
          alt={title}
          loading="lazy"
        />
      </Link>

      {/* Product Information */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-2.5 sm:gap-2 sm:p-4">

        <h2 className="line-clamp-2 min-h-[2.4em] break-words text-[13px] font-semibold leading-tight text-neutral-950 sm:text-lg sm:leading-snug">
          {title}
        </h2>

        <p className="line-clamp-2 min-h-[2.5em] break-words text-[11px] leading-4 text-neutral-600 sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
          {description}
        </p>

        {/* Price */}
        <p className="mt-auto pt-1 text-sm font-bold text-neutral-950 sm:text-lg">
          Rs. {Number(price).toLocaleString('en-PK')}
        </p>

        {/* Details Button */}
        <Link
          to={`/products/${id}`}
          className="inline-flex min-h-9 items-center justify-center border border-neutral-950 bg-neutral-950 px-2 py-2 text-center text-[11px] text-white transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 sm:min-h-11 sm:px-4 sm:text-sm"
        >
          {buttonText || 'View Details'}
        </Link>

      </div>
    </article>
  );
}

export default Card;
