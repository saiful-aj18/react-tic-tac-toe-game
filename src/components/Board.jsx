import { useState } from 'react';
import Square from './Square'
import { calculateWinner } from '../utils/calculateWinner';

const Board = () => {
  
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  let status;

  if(winner) {
    status = `Winner: ${winner}`
  } else if(!squares.includes(null)) {
    status = 'Match Draw'
  } else {
    status = `Next Player : ${xIsNext ? 'X' : 'O'}`
  }


  const handleClick = (index) => {
    if(squares[index] || calculateWinner(squares)) {
      return;
    }

    const newSquares = [...squares];

    if(xIsNext === true) {
      newSquares[index] = 'X';
    } else {
      newSquares[index] = 'O';
    }
    setSquares(newSquares);
    setXIsNext(!xIsNext);

  }

  console.log(xIsNext)

  return (
    <div className='max-w-300 mx-auto mr-4 p-20'>
      <div className='mb-4 text-lg font-bold text-cyan-400'>
        {status}
      </div>
      <div className='flex'>
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className='flex'>
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className='flex'>
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </div>
  )
}

export default Board;