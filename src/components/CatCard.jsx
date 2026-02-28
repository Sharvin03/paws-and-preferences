import { useState } from "react";

function CatCard({ image, onSwipe }) {
  const [startX, setStartX] = useState(0);
  const [moveX, setMoveX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    setMoveX(currentX - startX);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);

    if (moveX > 120) {
      onSwipe("right");
    } else if (moveX < -120) {
      onSwipe("left");
    }

    // Always snap back smoothly
    setMoveX(0);
  };

  const getOverlay = () => {
    if (moveX > 50) return "LIKE 💚";
    if (moveX < -50) return "NOPE ❌";
    return null;
  };

  return (
    <div
      className="card"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        transform: `translateX(${moveX}px) rotate(${moveX / 15}deg)`,
        transition: isDragging ? "none" : "transform 0.3s ease"
      }}
    >
      <img src={image} alt="Cat" />

      {getOverlay() && (
        <div className={`overlay ${moveX > 0 ? "like" : "nope"}`}>
          {getOverlay()}
        </div>
      )}
    </div>
  );
}

export default CatCard;