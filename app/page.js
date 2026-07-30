'use client';

import { useState } from 'react';
import styles from './page.module.css';

const WINNING_CONDITIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export default function Home() {
  const [board, setBoard] = useState(Array(9).fill(''));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);

  const gameOver = winner !== null;

  const checkWinner = (newBoard) => {
    for (const [a, b, c] of WINNING_CONDITIONS) {
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        return newBoard[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
      return;
    }

    if (!newBoard.includes('')) {
      setWinner('draw');
      return;
    }

    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const restartGame = () => {
    setBoard(Array(9).fill(''));
    setCurrentPlayer('X');
    setWinner(null);
  };

  const getStatus = () => {
    if (winner === 'draw') return "It's a Draw!";
    if (winner) return `Player ${winner} Wins!`;
    return `Player ${currentPlayer}'s Turn`;
  };

  const isWinningCell = (index) => {
    if (!winner || winner === 'draw') return false;
    for (const [a, b, c] of WINNING_CONDITIONS) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return [a, b, c].includes(index);
      }
    }
    return false;
  };

  return (
    <div className={styles.container}>
      <h1>Tic-Tac-Toe</h1>
      <h2 className={styles.status}>{getStatus()}</h2>
      <div className={styles.board}>
        {board.map((cell, index) => (
          <button
            key={index}
            className={`${styles.cell} ${isWinningCell(index) ? styles.winner : ''}`}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
      <button className={styles.restart} onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}
