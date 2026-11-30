import { Link } from 'react-router-dom';

function Card({ id, title, description, price, buttonText, image }) {
  return (
    <article className="flex min-w-0 flex-col gap-3 border border-neutral-300 bg-white p-4 transition hover:-translate-y-0.5 hover:border-neutral-900">
      <img
        className="aspect-square w-full bg-neutral-100 object-contain"
        src={image}
        alt={title}
      />
      <h2 className="mt-1 break-words text-lg font-semibold leading-snug text-neutral-950">{title}</h2>
      <p className="line-clamp-3 break-words text-sm leading-relaxed text-neutral-600">{description}</p>
      <p className="mt-auto text-lg font-bold text-neutral-950">Rs. {price}</p>
      <Link
        className="inline-flex min-h-11 items-center justify-center border border-neutral-950 bg-neutral-950 px-4 py-2.5 text-center text-sm text-white transition-colors hover:bg-white hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
        to={`/products/${id}`}
      >
        {buttonText || 'View Details'}
      </Link>
    </article>
  );
}

export default Card;