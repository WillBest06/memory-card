import { useEffect, useState } from "react";
import "./App.css";
import CardList from "./components/CardList";
import Header from "./components/Header";

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [isWon, setIsWon] = useState(false);

  const handleCardClick = (e) => {
    const card = e.currentTarget;

    if (clickedCards.includes(card)) {
      setScore(0);
      setClickedCards([]);
    } else {
      setClickedCards([...clickedCards, card]);
      setScore((prev) => {
        const newScore = prev + 1;

        if (newScore > highScore) setHighScore(newScore);

        if (newScore === cardGIFs.length) setIsWon(true);

        return newScore;
      });

      shuffle(cardGIFs);
    }
  };

  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const randIndex = Math.floor(Math.random() * (i + 1));

      [arr[i], arr[randIndex]] = [arr[randIndex], arr[i]];
    }
  };

  const [cardGIFs, setCardGIFs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const offset = Math.floor(499 * Math.random());

  useEffect(() => {
    const fetchGIFs = async () => {
      try {
        const myKey = "DvoJW7BOl4TTSxrKIHYgMK9fM6xe4hp4";
        const limit = 12;
        const searchTerm = "cats";

        const response = await fetch(
          `http://api.giphy.com/v1/gifs/search?q=${searchTerm}&api_key=${myKey}&limit=${limit}&offset=${offset}`,
          { mode: "cors" }
        );

        const responseJSON = await response.json();
        const data = responseJSON.data;
        setCardGIFs(data);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGIFs();
  }, []);

  const handleReset = () => {
    setIsWon(false);
    setScore(0);
  };

  return (
    <>
      <Header score={score} highScore={highScore}></Header>
      {!isWon && (
        <CardList
          handleCardClick={handleCardClick}
          cardGIFs={cardGIFs}
          isLoading={isLoading}
          error={error}
        ></CardList>
      )}

      {isWon && (
        <section className="win-screen">
          <h2>
            Congratulations, you won! Your scored {score} points which is the
            maximum possible.
          </h2>
          <button onClick={handleReset}>Click to reset</button>
        </section>
      )}
    </>
  );
}

export default App;
