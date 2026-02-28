import { useEffect, useState } from "react";
import CardStack from "./components/CardStack";
import Summary from "./components/Summary";

function App() {
  const TOTAL_CATS = 15;

  const [cats, setCats] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedCats, setLikedCats] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    const catImages = [];
    for (let i = 0; i < TOTAL_CATS; i++) {
      catImages.push(`https://cataas.com/cat?random=${i}`);
    }
    setCats(catImages);
  }, []);

  const handleSwipe = (direction) => {
    if (direction === "right") {
      setLikedCats([...likedCats, cats[currentIndex]]);
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex >= cats.length) {
      setShowSummary(true);
    } else {
      setCurrentIndex(nextIndex);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setLikedCats([]);
    setShowSummary(false);
  };

  return (
    <div className="app">
      {!showSummary ? (
        <CardStack
          cat={cats[currentIndex]}
          onSwipe={handleSwipe}
          index={currentIndex}
          total={cats.length}
        />
      ) : (
        <Summary likedCats={likedCats} onRestart={handleRestart} total={cats.length} />
      )}
    </div>
  );
}

export default App;