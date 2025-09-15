import { useEffect } from "react";
import Card from "./card";

function CardList() {
  const cardInfo = [];

  useEffect(() => {
    const fetchCatGIFs = async () => {
      const myKey = "DvoJW7BOl4TTSxrKIHYgMK9fM6xe4hp4";
      const limit = 1;
      const searchTerm = "silly+cats";

      const response = await fetch(
        `http://api.giphy.com/v1/gifs/search?q=${searchTerm}&api_key=${myKey}&limit=${limit}`,
        { mode: "cors" }
      );

      const data = await response.json();
      console.log(data);
    };

    fetchCatGIFs();
  }, []);

  return (
    <div className="card-list">
      {cardInfo.map((image) => (
        <Card image={image}></Card>
      ))}
    </div>
  );
}

export default CardList;
