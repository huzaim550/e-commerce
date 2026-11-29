function Card({ title, description, price, buttonText , image }) {
  return (
    <div className="card">
      <img src={ image } alt="Images of shirts" />
      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
      <p className="card-price">Rs. {price}</p>
      <button className="card-button">{buttonText}</button>
    </div>
  );
}

export default Card;