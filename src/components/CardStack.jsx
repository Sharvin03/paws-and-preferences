import CatCard from "./CatCard";

function CardStack({ cat, onSwipe, index, total }) {
  return (
    <div className="stack">
      <p className="progress">
        {total > 0 ? `${index + 1} / ${total}` : "Loading..."}
      </p>

      {cat && <CatCard image={cat} onSwipe={onSwipe} />}
    </div>
  );
}

export default CardStack;