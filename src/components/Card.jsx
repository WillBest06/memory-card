import "../styles/Card.css";

function Card({ gif, handleCardClick }) {
  return (
    <div className="card" onClick={handleCardClick}>
      <img src={gif.images.original.url} alt={gif.alt_text} />
      <h2>{gif.title}</h2>
    </div>
  );
}

export default Card;
