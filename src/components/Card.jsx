function Card({ gif }) {
  console.log("Gif value: ", gif);

  return (
    <div className="card">
      <img src={gif.images.original.url} alt={gif.alt_text} />
      <h2>{gif.title}</h2>
    </div>
  );
}

export default Card;
