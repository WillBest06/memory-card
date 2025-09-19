import Card from "./card";
import "../styles/CardList.css";

function CardList({ handleCardClick, cardGIFs, isLoading, error }) {
  if (isLoading) {
    return <div className="cards-loading">Loading...</div>;
  }

  if (error) {
    return <div>An error occurred: {error.message}</div>;
  }

  if (cardGIFs.length === 0) {
    return <div>No GIFs found.</div>;
  }

  return (
    <div className="card-list">
      {cardGIFs.map((gif) => (
        <Card key={gif.id} gif={gif} handleCardClick={handleCardClick}></Card>
      ))}
    </div>
  );
}

export default CardList;
