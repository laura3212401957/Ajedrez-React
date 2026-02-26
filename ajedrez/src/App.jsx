import React, { useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";
import "./App.css";

function App() {
  const [fen, setFen] = useState(new Chess().fen());

  // 👇 tamaño dinámico según el ancho de pantalla
  const boardSize = Math.min(500, window.innerWidth * 0.9);

  function onPieceDrop({ sourceSquare, targetSquare }) {
    if (!targetSquare) return false;

    const game = new Chess(fen);
    const result = game.move({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q",
    });

    if (!result) return false;
    setFen(game.fen());
    return true;
  }

  function resetGame() {
    setFen(new Chess().fen());
  }

  const game = new Chess(fen);

  return (
    <div className="container">
      <h1>App de Ajedrez ♟️</h1>
      <div className="board-wrapper">
        <Chessboard
          options={{
            position: fen,
            onPieceDrop,
            boardStyle: { width: boardSize, height: boardSize }, // 👈 tamaño dinámico
            darkSquareStyle: { backgroundColor: "#392F5A" },
            lightSquareStyle: { backgroundColor: "#EEC8E0" },
            dropSquareStyle: { backgroundColor: "#A8C7BB" },
            darkSquareNotationStyle: { color: "#FFAFF0" },
            lightSquareNotationStyle: { color: "#392F5A" },
          }}
        />
      </div>
      <button className="reset-button" onClick={resetGame}>
        Reiniciar partida
      </button>
      {game.isCheckmate() && <h2>¡Jaque Mate!</h2>}
      {game.isDraw() && <h2>Tablas</h2>}
    </div>
  );
}

export default App;