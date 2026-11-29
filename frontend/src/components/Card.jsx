import { Link } from 'react-router-dom';

function Card({ id, title, description, price, buttonText, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
      <p className="card-price">Rs. {price}</p>
      <Link className="card-button" to={`/products/${id}`}>
        {buttonText || 'View Details'}
      </Link>
    </div>
  );
}

export default Card;