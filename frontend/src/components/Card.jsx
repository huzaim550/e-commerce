
function Card({ title, description, price, buttonText }) {
  return (
    <div className="card">
      <h2>{title}</h2>

      <p>{description}</p>

      <h3>Rs. {price}</h3>

      <button>{buttonText}</button>
    </div>
  );
}

export default Card;
