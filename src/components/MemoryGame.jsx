import { useEffect, useEffectEvent, useState } from "react";

const MemoryGame = () => {
  const [gridSize, setGridSize] = useState(4);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [won, setWon] = useState(false);
  const [moves, setMoves] = useState(0);

  const handleGridSize = (e) => {
    const size = Number(e.target.value);
    if (size >= 2 && size <= 10) {
      setGridSize(size);
    }
  };

  const initializeGame = () => {
    setMoves(gridSize * gridSize + 5);

    const totalCards = gridSize * gridSize;
    const pairCards = Math.floor(totalCards / 2);

    const numbers = [...Array(pairCards).keys()].map((n) => n + 1);

    const shuffledCards = [...numbers, ...numbers]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards)
      .map((number, index) => ({ id: index, number }));
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setDisabled(false);
    setWon(false);
  };
  useEffect(() => {
    initializeGame();
  }, [gridSize]);

  const checkMatch = (secondId) => {
    const [firstId] = flipped;
    console.log(firstId);
    if (cards[firstId].number === cards[secondId].number) {
      setSolved((prev) => [...prev, firstId, secondId]);
      setFlipped([]);
      setDisabled(false);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 1000);
    }
  };
  const handleMoves = (e) => {
    const value = Number(e.target.value);
    if (value >= 0) {
      setMoves(value);
    }
  };
  const handleClick = (id) => {
    if (moves >= 1) {
      setMoves((prev) => prev - 1);
    } else {
      return;
    }
    if (disabled || won) return;
    if (flipped.length === 0) {
      setFlipped([id]);
      return;
    }
    if (flipped.length === 1) {
      setDisabled(true);
      if (flipped[0] !== id) {
        setFlipped((prev) => [...prev, id]);

        checkMatch(id);
      } else {
        setDisabled(false);
        setFlipped([]);
      }
    }
  };
  const isFlipped = (id) => flipped.includes(id) || solved.includes(id);
  const isSolved = (id) => solved.includes(id);

  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0) {
      setWon(true);
    }
  }, [solved, cards]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Memory Game</h1>
      {/* input*/}
      <div className="mb-4 flex gap-4">
        <div>
          <label htmlFor="gridSize" className="mr-2">
            Grid size: (max-10){" "}
          </label>
          <input
            type="number"
            id="gridSize"
            min={2}
            max={10}
            value={gridSize}
            onChange={handleGridSize}
            className="border-2
border-gray-300 rounded px-2 py-1"
          />
        </div>
        <div>
          <label htmlFor="moves">Set max Moves</label>
          <input
            type="number"
            id="moves"
            className="border-2
border-gray-300 rounded px-2 py-1 ml-2 w-20"
            value={moves}
            onChange={handleMoves}
          />
        </div>
      </div>
      <div className="flex gap-4 my-2 ">
        <span className=" font-semibold text-2xl">Moves Left : </span>
        <span className="text-2xl  font-bold">{moves}</span>
      </div>
      {/* memory game board*/}
      <div
        className={`grid   gap-2 mb-4`}
        style={{
          gridTemplateColumns: `repeat(${gridSize},minmax(0,1fr))`,
          width: `min(100%, ${gridSize}*80px)`,
        }}
      >
        {cards.map((card, i) => {
          return (
            <div
              onClick={() => handleClick(card.id)}
              key={i}
              className={`aspect-square flex items-center justify-center text-xl font-bold rounded-lg cursor-pointer transition-all duration-300    ${
                isFlipped(card.id)
                  ? isSolved(card.id)
                    ? "bg-green-500 text-white"
                    : "bg-blue-500 text-white"
                  : "bg-gray-600/50 hover:bg-gray-500"
              }`}
            >
              {isFlipped(card.id) ? card.number : "?"}
            </div>
          );
        })}
      </div>
      {/* result */}
      {won && (
        <div
          className="mt-4 text-4xl font-bold
text-green-600 animate-bounce"
        >
          You Won The Game
        </div>
      )}
      {moves === 0 && (
        <div
          className="mt-4 text-4xl font-bold
text-red-600 animate-bounce"
        >
          You dont have moves
        </div>
      )}
      {/* reset t*/}
      <button
        onClick={initializeGame}
        className="bg-green-500
mt-4 p-4 py-2
text-white rounded  hover:bg-green-600 duration-400 transition-color"
      >
        {won ? "play Again" : "Reset Game"}
      </button>
    </div>
  );
};

export default MemoryGame;
