function Summary({ likedCats, onRestart, total }) {
  return (
    <div className="summary">
      <h2>
        You liked {likedCats.length} out of {total} cats 🐾
      </h2>

      <div className="liked-grid">
        {likedCats.map((cat, index) => (
          <img key={index} src={cat} alt="Liked cat" />
        ))}
      </div>

      <button onClick={onRestart}>Start Again</button>
    </div>
  );
}

export default Summary;