import { useEffect, useState } from "react";
import Card from "./card";
import "../styles/CardList.css";

function CardList({ handleCardClick }) {
  const [cardInfo, setCardInfo] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const offset = Math.floor(499 * Math.random());

  useEffect(() => {
    const fetchGIFs = async () => {
      try {
        const myKey = "DvoJW7BOl4TTSxrKIHYgMK9fM6xe4hp4";
        const limit = 5;
        const searchTerm = "cats";

        const response = await fetch(
          `http://api.giphy.com/v1/gifs/search?q=${searchTerm}&api_key=${myKey}&limit=${limit}&offset=${offset}`,
          { mode: "cors" }
        );

        const responseJSON = await response.json();
        const data = responseJSON.data;
        setCardInfo(data);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGIFs();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>An error occurred: {error.message}</div>;
  }

  if (cardInfo.length === 0) {
    return <div>No GIFs found.</div>;
  }

  return (
    <div className="card-list">
      {cardInfo.map((gif) => (
        <Card key={gif.id} gif={gif} handleCardClick={handleCardClick}></Card>
      ))}
    </div>
  );
}

export default CardList;
