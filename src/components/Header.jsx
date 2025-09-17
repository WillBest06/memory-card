import "../styles/Header.css";

function Header({ score, highScore }) {
  return (
    <header className="header">
      <section className="game-info">
        <h1>Memory game</h1>

        <div>
          <h2>How it works</h2>
          <ol>
            <li>Clicking a card scores you 1 point and shuffles the deck</li>
            <li>
              However, clicking the same card more than once resets your score
              to 0.
            </li>
            <li>
              The goal is to score as many points as you can by clicking each
              card exactly once.
            </li>
          </ol>
        </div>
      </section>

      <section className="scoreboard">
        <h2>Score: {score}</h2>
        <h2>High score: {highScore}</h2>
      </section>
    </header>
  );
}

export default Header;
