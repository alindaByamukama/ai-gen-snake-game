import React, { useState, useEffect, useRef } from 'react';

// Grid size
const GRID_SIZE = 20;

// Directions
const DIRS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

interface SnakeGameProps {
  speedMultiplier: number;
  onScoreUpdate: (score: number, highScore: number) => void;
  onLog: (msg: string) => void;
}

export default function SnakeGame({ speedMultiplier, onScoreUpdate, onLog }: SnakeGameProps) {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [dir, setDir] = useState(DIRS.RIGHT);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const dirRef = useRef(dir);
  
  // Game Loop
  useEffect(() => {
    if (gameOver || isPaused || !isStarted) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + dirRef.current.x,
          y: head.y + dirRef.current.y,
        };

        // Check Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          onLog('[SYS] Snake extended (+10)');
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const currentSpeed = Math.max(50, 150 - (speedMultiplier - 1) * 100);
    const interval = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, isStarted, speedMultiplier]);

  // Sync state upward
  useEffect(() => {
    onScoreUpdate?.(score, highScore);
  }, [score, highScore, onScoreUpdate]);

  useEffect(() => {
    if (gameOver) {
      onLog?.('[WRN] WARNING: SYSTEM FAILURE - GAME OVER');
    }
  }, [gameOver, onLog]);

  useEffect(() => {
    if (isStarted && !gameOver) {
      onLog?.('[SYS] Neural sequence initiated');
    }
  }, [isStarted, gameOver, onLog]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!isStarted) {
        if (e.key === ' ' || e.key.startsWith('Arrow')) {
          resetGame();
          setIsStarted(true);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dirRef.current !== DIRS.DOWN) {
            setDir(DIRS.UP);
            dirRef.current = DIRS.UP;
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dirRef.current !== DIRS.UP) {
            setDir(DIRS.DOWN);
            dirRef.current = DIRS.DOWN;
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dirRef.current !== DIRS.RIGHT) {
            setDir(DIRS.LEFT);
            dirRef.current = DIRS.LEFT;
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dirRef.current !== DIRS.LEFT) {
            setDir(DIRS.RIGHT);
            dirRef.current = DIRS.RIGHT;
          }
          break;
        case ' ': // Spacebar to pause/unpause
          if (gameOver) {
            resetGame();
          } else {
            setIsPaused((p) => !p);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isStarted]);

  const generateFood = (currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  };

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDir(DIRS.RIGHT);
    dirRef.current = DIRS.RIGHT;
    setFood(generateFood([{ x: 10, y: 10 }]));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  return (
    <div className="h-full w-full flex flex-col font-sans">
      {/* HUD Header */}
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Score</p>
            <p className="text-xl font-mono text-lime-400">{score.toString().padStart(5, '0')}</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Best</p>
            <p className="text-xl font-mono text-zinc-400">{highScore.toString().padStart(5, '0')}</p>
          </div>
        </div>
        <div className="text-right flex items-center gap-2">
           <button 
             onClick={() => isStarted && setIsPaused(!isPaused)} 
             className="w-10 h-10 border border-zinc-800 text-zinc-400 bg-zinc-900 rounded-lg hover:text-white hover:border-zinc-500 transition-all flex items-center justify-center font-bold"
           >
             {isPaused ? '▶' : '||'}
           </button>
        </div>
      </div>

      {/* Game Board Container */}
      <div className="flex-grow bg-black rounded-xl border-4 border-zinc-900 relative p-1 overflow-hidden flex items-center justify-center">
        <div className="w-full h-full max-h-full max-w-full aspect-square relative">
          {/* Abstract Background Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #3f3f46 1px, transparent 1px), linear-gradient(to bottom, #3f3f46 1px, transparent 1px)', backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`}}></div>
          
          <div 
            className="relative w-full h-full grid gap-[1px]"
            style={{
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            }}
          >
            {/* Render Snake */}
            {snake.map((segment, index) => {
              const isHead = index === 0;
              return (
                <div
                  key={index}
                  className={`${
                    isHead ? 'bg-lime-400 shadow-[0_0_10px_#65a30d]' : 'bg-lime-600'
                  } rounded-sm`}
                  style={{
                    gridColumnStart: segment.x + 1,
                    gridRowStart: segment.y + 1,
                  }}
                />
              );
            })}

            {/* Render Food */}
            <div
              className="bg-red-500 rounded-full shadow-[0_0_15px_#ef4444] animate-pulse scale-75"
              style={{
                gridColumnStart: food.x + 1,
                gridRowStart: food.y + 1,
              }}
            />
          </div>

          {/* Overlays */}
          {!isStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-20 backdrop-blur-sm">
              <button onClick={() => {resetGame(); setIsStarted(true);}} className="px-6 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-lg hover:scale-105 transition-transform active:scale-95">
                Start Game
              </button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 backdrop-blur-sm">
              <div className="text-red-500 text-3xl mb-4 font-bold uppercase tracking-widest drop-shadow-[0_0_10px_#ef4444]">
                Game Over
              </div>
              <button onClick={() => {resetGame(); setIsStarted(true);}} className="px-6 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-lg hover:scale-105 transition-transform active:scale-95">
                Play Again
              </button>
            </div>
          )}

          {isPaused && !gameOver && isStarted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20 backdrop-blur-sm">
              <div className="text-white text-2xl font-bold tracking-widest uppercase">
                Paused
              </div>
            </div>
          )}

          {/* Controls Overlay Hint */}
          <div className="absolute bottom-4 right-4 flex gap-2 pointer-events-none opacity-50 hidden sm:flex">
            <div className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-500 font-mono text-xs">W</div>
            <div className="flex flex-col gap-2">
              <div className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-500 font-mono text-xs">A</div>
              <div className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-500 font-mono text-xs">S</div>
              <div className="w-8 h-8 rounded border border-zinc-700 flex items-center justify-center text-zinc-500 font-mono text-xs">D</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
