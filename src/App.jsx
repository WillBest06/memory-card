import { useState } from "react";
import "./App.css";
import CardList from "./components/CardList";
import Header from "./components/Header";

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);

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

        return newScore;
      });
    }
  };

  return (
    <>
      <Header score={score} highScore={highScore}></Header>
      <CardList handleCardClick={handleCardClick}></CardList>
    </>
  );
}

export default App;
