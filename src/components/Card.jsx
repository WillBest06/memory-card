function Card(image) {
  return (
    <div className="card">
      <img src={image.url} alt={image.alt} />
      <h2>Mystery cat</h2>
    </div>
  );
}

export default Card;
