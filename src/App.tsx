import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';

type Player = 'X' | 'O' | null;
type Board = Player[];

function App() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [winningCells, setWinningCells] = useState<number[]>([]);

  const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6], // Diagonal top-right to bottom-left
  ];

  const checkWinner = (board: Board): { winner: Player; winningCells: number[] } => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], winningCells: combination };
      }
    }
    return { winner: null, winningCells: [] };
  };

  const checkDraw = (board: Board): boolean => {
    return board.every(cell => cell !== null) && !checkWinner(board).winner;
  };

  useEffect(() => {
    const { winner: gameWinner, winningCells: gameWinningCells } = checkWinner(board);
    if (gameWinner) {
      setWinner(gameWinner);
      setWinningCells(gameWinningCells);
    } else if (checkDraw(board)) {
      setIsDraw(true);
    }
  }, [board]);

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
    setWinningCells([]);
  };

  const getGameStatus = () => {
    if (winner) {
      return `🎉 Player ${winner} Wins!`;
    }
    if (isDraw) {
      return "🤝 It's a Draw!";
    }
    return `Player ${currentPlayer}'s Turn`;
  };

  const getCellClass = (index: number) => {
    let baseClass = "w-24 h-24 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center text-4xl font-bold cursor-pointer transition-all duration-200 hover:border-blue-400 hover:shadow-lg hover:scale-105";
    
    if (board[index]) {
      baseClass += " cursor-not-allowed";
    }
    
    if (winningCells.includes(index)) {
      baseClass += " bg-green-100 border-green-400 animate-pulse";
    }
    
    return baseClass;
  };

  const getPlayerColor = (player: Player) => {
    if (player === 'X') return 'text-blue-600';
    if (player === 'O') return 'text-teal-600';
    return '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Tic Tac Toe</h1>
          <div className="text-xl font-semibold text-gray-600 mb-4">
            {getGameStatus()}
          </div>
          
          {/* Player indicators */}
          <div className="flex justify-center space-x-8 mb-4">
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              currentPlayer === 'X' && !winner && !isDraw 
                ? 'bg-blue-100 border-2 border-blue-300' 
                : 'bg-gray-100'
            }`}>
              <span className="text-2xl font-bold text-blue-600">X</span>
              <span className="text-sm font-medium text-gray-700">Player 1</span>
            </div>
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              currentPlayer === 'O' && !winner && !isDraw 
                ? 'bg-teal-100 border-2 border-teal-300' 
                : 'bg-gray-100'
            }`}>
              <span className="text-2xl font-bold text-teal-600">O</span>
              <span className="text-sm font-medium text-gray-700">Player 2</span>
            </div>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              className={getCellClass(index)}
              disabled={!!cell || !!winner || isDraw}
            >
              <span className={getPlayerColor(cell)}>
                {cell}
              </span>
            </button>
          ))}
        </div>

        {/* Reset Button */}
        <div className="text-center">
          <button
            onClick={resetGame}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <RotateCcw size={20} />
            <span>New Game</span>
          </button>
        </div>

        {/* Game Stats */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Click any empty cell to make your move</p>
        </div>
      </div>
    </div>
  );
}

export default App;