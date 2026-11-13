
const Card = ({ title , description , buttonText}) => {
  return (
    <div className="card">

      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
      <button className="card-button">{buttonText}</button>
    </div>
  )
}

export default Card