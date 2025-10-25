
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
    Player,
    Piece,
    PlayerColor,
    GamePhase,
    PieceState,
    Cell,
    PlayerStats
} from './types';
import {
    BOARD_SIZE,
    PLAYER_COLORS,
    PATH,
    START_POSITIONS,
    HOME_PATH_START_POS,
    HOME_PATH,
    SAFE_POSITIONS,
    BASE_POSITIONS,
    COLOR_CLASSES,
} from './constants';
import { StarIcon, CrownIcon, SoundOnIcon, SoundOffIcon, TrophyIcon, CaptureIcon, HomeIcon, ClockIcon, MusicOnIcon, MusicOffIcon } from './components/icons';

const SOUNDS = {
  roll: 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/dice-roll.mp3',
  move: 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/piece-move.mp3',
  capture: 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/piece-capture.mp3',
  home: 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/piece-home.mp3',
  win: 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/game-win.mp3',
};
const BG_MUSIC = 'https://cdn.jsdelivr.net/gh/k-next/sfx-test/ludo/ludo-bg.mp3';


const createInitialPlayers = (numPlayers: number): Player[] => {
    return PLAYER_COLORS.slice(0, numPlayers).map((color) => ({
        color,
        pieces: Array.from({ length: 4 }, (_, i) => ({
            id: i,
            color,
            state: 'base',
            position: -1,
        })),
    }));
};

const initialStats: Record<PlayerColor, PlayerStats> = {
    red: { gamesWon: 0, piecesCaptured: 0, piecesSentHome: 0 },
    green: { gamesWon: 0, piecesCaptured: 0, piecesSentHome: 0 },
    yellow: { gamesWon: 0, piecesCaptured: 0, piecesSentHome: 0 },
    blue: { gamesWon: 0, piecesCaptured: 0, piecesSentHome: 0 },
};

const getCellProperties = (row: number, col: number): Cell => {
    if (row === 7 && col === 7) return { type: 'home' };

    // Player bases
    if (row < 6) {
        if (col < 6) return { type: 'base', color: 'red' };
        if (col > 8) return { type: 'base', color: 'green' };
    } else if (row > 8) {
        if (col < 6) return { type: 'base', color: 'blue' };
        if (col > 8) return { type: 'base', color: 'yellow' };
    }

    // Home paths
    const homePathColor = PLAYER_COLORS.find(color => 
        HOME_PATH[color].some(p => p.row === row && p.col === col)
    );
    if (homePathColor) return { type: 'home-path', color: homePathColor };

    // Main path
    const pathIndex = PATH.findIndex(p => p.row === row && p.col === col);
    if (pathIndex !== -1) {
        const startColor = PLAYER_COLORS.find(color => START_POSITIONS[color] === pathIndex);
        return { type: 'path', isSafe: SAFE_POSITIONS.includes(pathIndex), color: startColor };
    }
    
    return { type: 'none' };
};

const generateBoardLayout = (): Cell[][] => {
    return Array.from({ length: BOARD_SIZE }, (_, r) =>
        Array.from({ length: BOARD_SIZE }, (_, c) => getCellProperties(r, c))
    );
};

const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const PieceComponent: React.FC<{ 
    piece: Piece; 
    isMovable: boolean; 
    onClick: () => void; 
    animationTrigger?: 'capture' | 'home', 
    style: React.CSSProperties, 
    onCaptureAnimationEnd: (piece: Piece) => void 
}> = ({ piece, isMovable, onClick, animationTrigger, style, onCaptureAnimationEnd }) => {
    const colorClass = COLOR_CLASSES[piece.color].bg;
    const borderClass = COLOR_CLASSES[piece.color].border;
    
    const animationClass = animationTrigger === 'capture' ? 'animate-capture-shake' : '';

    const handleAnimationEnd = () => {
        if (animationTrigger === 'capture') {
            onCaptureAnimationEnd(piece);
        }
    };
    
    return (
        <div 
            className={`absolute rounded-full ${colorClass} border-2 ${borderClass} flex items-center justify-center cursor-pointer transition-all duration-500 ease-in-out ${isMovable ? 'ring-4 ring-white shadow-lg animate-pulse-ring' : 'hover:scale-105'} ${animationClass}`}
            onClick={onClick}
            onAnimationEnd={handleAnimationEnd}
            aria-label={`Piece ${piece.color} ${piece.id}`}
            style={style}
        >
            <div className={`w-3/4 h-3/4 rounded-full ${colorClass} border-2 border-white/50`}></div>
        </div>
    );
};

const DiceComponent: React.FC<{ value: number | null; isRolling: boolean; onClick: () => void; canRoll: boolean }> = ({ value, isRolling, onClick, canRoll }) => {
    type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;
    const [displayValue, setDisplayValue] = useState<DiceValue>(1);

    useEffect(() => {
        let intervalId: number | undefined;
        if (isRolling) {
            intervalId = window.setInterval(() => {
                setDisplayValue(prev => (Math.floor(Math.random() * 6) + 1) as DiceValue);
            }, 75);
        } else if (value) {
            setDisplayValue(value as DiceValue);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [isRolling, value]);

    const pipsLayout: Record<DiceValue, number[][]> = {
        1: [[50, 50]],
        2: [[25, 25], [75, 75]],
        3: [[25, 25], [50, 50], [75, 75]],
        4: [[25, 25], [25, 75], [75, 25], [75, 75]],
        5: [[25, 25], [25, 75], [50, 50], [75, 25], [75, 75]],
        6: [[25, 25], [25, 75], [50, 25], [50, 75], [75, 25], [75, 75]],
    };
    
    const currentPips = pipsLayout[displayValue];
    
    return (
        <div 
            onClick={canRoll ? onClick : undefined}
            className={`relative mx-auto w-24 h-24 mb-4 rounded-lg bg-white shadow-lg flex items-center justify-center transition-all duration-300
                ${canRoll ? 'border-4 border-indigo-500 cursor-pointer hover:scale-105' : 'border-4 border-slate-600'}
                ${isRolling ? 'animate-dice-roll' : ''}
            `}
            style={{ perspective: '1000px' }}
            aria-label={`Dice showing ${value}`}
        >
            {value === null && !isRolling && !canRoll ? (
                 <span className="text-5xl font-bold text-slate-500">?</span>
            ) : (
                <div className="relative w-full h-full">
                    {currentPips.map(([top, left], i) => (
                        <div
                            key={i}
                            className="absolute w-4 h-4 bg-slate-800 rounded-full"
                            style={{ top: `${top}%`, left: `${left}%`, transform: 'translate(-50%, -50%)' }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const App: React.FC = () => {
    const [numPlayers, setNumPlayers] = useState(0);
    const [players, setPlayers] = useState<Player[]>([]);
    const [gamePhase, setGamePhase] = useState<GamePhase>('setup');
    const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
    const [diceValue, setDiceValue] = useState<number | null>(null);
    const [movablePieces, setMovablePieces] = useState<number[]>([]);
    const [winner, setWinner] = useState<PlayerColor | null>(null);
    const [message, setMessage] = useState('Select number of players to start.');
    const [isMuted, setIsMuted] = useState(false);
    const [isMusicMuted, setIsMusicMuted] = useState(true);
    const [isRolling, setIsRolling] = useState(false);
    const [animationEvents, setAnimationEvents] = useState<Record<string, 'capture' | 'home'>>({});
    const [playerStats, setPlayerStats] = useState<Record<PlayerColor, PlayerStats>>(initialStats);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const musicRef = useRef<HTMLAudioElement>(null);
    const boardRef = useRef<HTMLDivElement>(null);

    const currentPlayer = players[currentPlayerIndex];
    const boardLayout = useMemo(() => generateBoardLayout(), []);

    useEffect(() => {
        try {
            const savedStats = localStorage.getItem('ludoPlayerStats');
            if (savedStats) setPlayerStats(JSON.parse(savedStats));
        } catch (error) { console.error("Failed to load player stats", error); }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('ludoPlayerStats', JSON.stringify(playerStats));
        } catch (error) { console.error("Failed to save player stats", error); }
    }, [playerStats]);

    useEffect(() => {
        let timerId: number | undefined;
        if (isTimerRunning) {
            timerId = window.setInterval(() => setElapsedTime(prev => prev + 1), 1000);
        }
        return () => { if (timerId) clearInterval(timerId); };
    }, [isTimerRunning]);

    useEffect(() => {
        const audioEl = musicRef.current;
        if (!audioEl) return;
        audioEl.loop = true;
        audioEl.volume = 0.2;
        const playMusic = async () => {
            try {
                if (gamePhase !== 'setup' && !isMusicMuted && audioEl.paused) {
                    await audioEl.play();
                } else if ((gamePhase === 'setup' || isMusicMuted) && !audioEl.paused) {
                    audioEl.pause();
                }
            } catch (error) { console.error("Music playback failed:", error); }
        };
        playMusic();
    }, [gamePhase, isMusicMuted]);

    const playSound = useCallback((soundUrl: string) => {
        if (!isMuted) {
            const audio = new Audio(soundUrl);
            audio.play().catch(e => console.error("Error playing sound:", e.message));
        }
    }, [isMuted]);

    const startGame = useCallback((playersCount: number) => {
        setNumPlayers(playersCount);
        setPlayers(createInitialPlayers(playersCount));
        setGamePhase('rolling');
        setCurrentPlayerIndex(0);
        setDiceValue(null);
        setWinner(null);
        setElapsedTime(0);
        setIsTimerRunning(false);
        setMessage(`${PLAYER_COLORS[0]}'s turn to roll.`);
    }, []);

    const resetStats = () => {
        if (window.confirm("Reset all player statistics?")) {
            setPlayerStats(initialStats);
        }
    };

    const nextTurn = useCallback(() => {
        setDiceValue(null);
        setMovablePieces([]);
        const nextPlayerIndex = (currentPlayerIndex + 1) % numPlayers;
        setCurrentPlayerIndex(nextPlayerIndex);
        setGamePhase('rolling');
        setMessage(`${PLAYER_COLORS[nextPlayerIndex]}'s turn to roll.`);
    }, [currentPlayerIndex, numPlayers]);

    const handleDiceRoll = () => {
        if (gamePhase !== 'rolling' || isRolling) return;

        if (!isTimerRunning) setIsTimerRunning(true);

        setIsRolling(true);
        playSound(SOUNDS.roll);

        setTimeout(() => {
            const roll = Math.floor(Math.random() * 6) + 1;
            setDiceValue(roll);
            setMessage(`${currentPlayer.color} rolled a ${roll}.`);
            setIsRolling(false);

            const findMovablePieces = (player: Player, roll: number): number[] => {
                return player.pieces.filter(p => {
                    if (p.state === 'finished') return false;
                    if (p.state === 'base') return roll === 6;
                    if (p.state === 'active') {
                        const startPos = START_POSITIONS[p.color];
                        const progress = (p.position - startPos + PATH.length) % PATH.length;
                        return (progress + roll) <= 56;
                    }
                    if (p.state === 'home') {
                        return (p.position + roll) < HOME_PATH[p.color].length;
                    }
                    return false;
                }).map(p => p.id);
            };

            const movable = findMovablePieces(currentPlayer, roll);

            if (movable.length > 0) {
                setMovablePieces(movable);
                setGamePhase('moving');
                setMessage(`${currentPlayer.color}, choose a piece to move.`);
            } else {
                setMessage(`${currentPlayer.color} can't move. Turn passes.`);
                setTimeout(() => roll !== 6 ? nextTurn() : setGamePhase('rolling'), 1000);
            }
        }, 500);
    };

    const handleCaptureAnimationEnd = useCallback((piece: Piece) => {
        setPlayers(prevPlayers => {
            const newPlayers = JSON.parse(JSON.stringify(prevPlayers)) as Player[];
            const playerToUpdate = newPlayers.find(p => p.color === piece.color);
            if(playerToUpdate){
                const pieceToUpdate = playerToUpdate.pieces.find(p => p.id === piece.id);
                if (pieceToUpdate) {
                    pieceToUpdate.state = 'base';
                    pieceToUpdate.position = -1;
                }
            }
            return newPlayers;
        });
        setAnimationEvents(prev => {
            const newEvents = { ...prev };
            delete newEvents[`${piece.color}-${piece.id}`];
            return newEvents;
        });
    }, []);

    const movePiece = useCallback((pieceId: number) => {
        if (gamePhase !== 'moving' || !movablePieces.includes(pieceId) || diceValue === null) return;

        let newPlayers = JSON.parse(JSON.stringify(players)) as Player[];
        const playerToUpdate = newPlayers.find(p => p.color === currentPlayer.color)!;
        const pieceToMove = playerToUpdate.pieces.find(p => p.id === pieceId)!;
        
        let captured = false;
        let enteredHome = false;

        if (pieceToMove.state === 'base' && diceValue === 6) {
            pieceToMove.state = 'active';
            pieceToMove.position = START_POSITIONS[pieceToMove.color];
        } else if (pieceToMove.state === 'active') {
            const startPos = START_POSITIONS[pieceToMove.color];
            const progress = (pieceToMove.position - startPos + PATH.length) % PATH.length;
            if (progress + diceValue < 52) {
                pieceToMove.position = (pieceToMove.position + diceValue) % PATH.length;
            } else {
                const homePathIndex = (progress + diceValue) - 52;
                pieceToMove.state = 'home';
                pieceToMove.position = homePathIndex;
                enteredHome = true;
            }
        } else if (pieceToMove.state === 'home') {
            const newHomePos = pieceToMove.position + diceValue;
            if (newHomePos === HOME_PATH[pieceToMove.color].length - 1) { // -1 because length is 6, indices are 0-5
                pieceToMove.state = 'finished';
                pieceToMove.position = -1;
                playSound(SOUNDS.home);
                setPlayerStats(prev => ({ ...prev, [currentPlayer.color]: { ...prev[currentPlayer.color], piecesSentHome: prev[currentPlayer.color].piecesSentHome + 1 } }));
            } else {
                pieceToMove.position = newHomePos;
            }
        }
        
        const newCoords = pieceToMove.state === 'active' ? PATH[pieceToMove.position] : pieceToMove.state === 'home' ? HOME_PATH[pieceToMove.color][pieceToMove.position] : null;

        if (newCoords) {
            if (pieceToMove.state === 'active' && !SAFE_POSITIONS.includes(pieceToMove.position)) {
                 newPlayers.forEach(p => {
                    if (p.color !== currentPlayer.color) {
                        p.pieces.forEach(op => {
                            if (op.state === 'active' && op.position === pieceToMove.position) {
                                captured = true;
                                setAnimationEvents(prev => ({ ...prev, [`${op.color}-${op.id}`]: 'capture' }));
                                setPlayerStats(prev => ({ ...prev, [currentPlayer.color]: { ...prev[currentPlayer.color], piecesCaptured: prev[currentPlayer.color].piecesCaptured + 1 } }));
                            }
                        });
                    }
                });
            }
            
            if(pieceToMove.state === 'active'){
                PLAYER_COLORS.forEach(color => {
                    if(color !== currentPlayer.color){
                        const homePath = HOME_PATH[color];
                        if (homePath.some(c => c.row === newCoords.row && c.col === newCoords.col)) {
                            const owner = newPlayers.find(p => p.color === color);
                            if (owner?.pieces.some(p => p.state === 'home' && HOME_PATH[color][p.position]?.row === newCoords.row && HOME_PATH[color][p.position]?.col === newCoords.col)) {
                                captured = true;
                                setAnimationEvents(prev => ({ ...prev, [`${pieceToMove.color}-${pieceToMove.id}`]: 'capture' }));
                                setPlayerStats(prev => ({ ...prev, [color]: { ...prev[color], piecesCaptured: prev[color].piecesCaptured + 1 } }));
                            }
                        }
                    }
                });
            }
        }

        if (captured) playSound(SOUNDS.capture);
        else if (pieceToMove.state !== 'finished' && !enteredHome) playSound(SOUNDS.move);
        else if(enteredHome) playSound(SOUNDS.move);

        setPlayers(newPlayers);

        if (playerToUpdate.pieces.every(p => p.state === 'finished')) {
            setWinner(currentPlayer.color);
            setGamePhase('finished');
            setMessage(`${currentPlayer.color} wins!`);
            playSound(SOUNDS.win);
            setIsTimerRunning(false);
            setPlayerStats(prev => ({ ...prev, [currentPlayer.color]: { ...prev[currentPlayer.color], gamesWon: prev[currentPlayer.color].gamesWon + 1 } }));
        } else {
            (diceValue === 6 || captured) ? setGamePhase('rolling') : nextTurn();
            if (diceValue === 6 || captured) setMessage(`${currentPlayer.color} gets another turn.`);
            setMovablePieces([]);
        }
    }, [gamePhase, movablePieces, diceValue, players, currentPlayer, playSound, nextTurn]);

    const getPieceStyle = useCallback((piece: Piece): React.CSSProperties => {
        if (!boardRef.current) return {};
        const boardRect = boardRef.current.getBoundingClientRect();
        const cellSize = boardRect.width / BOARD_SIZE;
        const size = cellSize * 0.75;

        const piecesInSameSpot = players.flatMap(p => p.pieces).filter(otherPiece => {
            if (piece.state === 'base' || otherPiece.state === 'base') return false;
            if (piece.state === 'finished' || otherPiece.state === 'finished') return false;
            
            if (piece.state === 'active' && otherPiece.state === 'active') return piece.position === otherPiece.position;
            if (piece.state === 'home' && otherPiece.state === 'home') {
                 if(piece.color !== otherPiece.color) return false;
                 return piece.position === otherPiece.position;
            }
            return false;
        });
        
        const totalInCell = piecesInSameSpot.length;
        const indexInCell = piecesInSameSpot.findIndex(p => p.color === piece.color && p.id === piece.id);

        let coords: { row: number, col: number };
        if (piece.state === 'base') {
            coords = BASE_POSITIONS[piece.color][piece.id];
        } else if (piece.state === 'active') {
            coords = PATH[piece.position];
        } else if (piece.state === 'home' && piece.position >= 0 && piece.position < HOME_PATH[piece.color].length) {
            coords = HOME_PATH[piece.color][piece.position];
        } else {
            return { display: 'none' };
        }
        
        let top = coords.row * cellSize + (cellSize - size) / 2;
        let left = coords.col * cellSize + (cellSize - size) / 2;
        let effectiveSize = size;
        
        if (totalInCell > 1) {
            effectiveSize = size / 1.5;
            const offset = (size - effectiveSize * 1.5) / 2;
            const positions = [
                { t: -offset, l: -offset }, { t: -offset, l: offset },
                { t: offset, l: -offset }, { t: offset, l: offset }
            ];
            if(indexInCell < 4 && indexInCell > -1) {
                top += positions[indexInCell].t;
                left += positions[indexInCell].l;
            }
        }

        return {
            top: `${top}px`,
            left: `${left}px`,
            width: `${effectiveSize}px`,
            height: `${effectiveSize}px`,
            transition: 'top 0.4s ease-in-out, left 0.4s ease-in-out',
        };
    }, [players]);

    const renderBoard = () => (
        <div className="grid grid-cols-15 grid-rows-15 aspect-square border-4 border-slate-700 bg-slate-800 shadow-2xl relative" ref={boardRef}>
            {boardLayout.map((row, r) => row.map((cell, c) => {
                let cellClass = 'w-full h-full';
                if (cell.type === 'base' && cell.color) {
                    cellClass += ` ${COLOR_CLASSES[cell.color].bg}`;
                } else if (cell.type === 'home') {
                    cellClass += ' bg-gradient-to-tl from-red-500 via-green-500 via-yellow-400 to-blue-500';
                } else if (cell.type === 'path' || cell.type === 'home-path') {
                    cellClass += ' border border-slate-600/50';
                    if (cell.color) cellClass += ` ${COLOR_CLASSES[cell.color].bg} bg-opacity-80`;
                    if (cell.isSafe) cellClass += ` relative`;
                }

                const piecesOnCell = players.flatMap(p => p.pieces).filter(piece => {
                    if (piece.state === 'finished' || piece.state === 'base') return false;
                    const pieceCoords = piece.state === 'active' ? PATH[piece.position] : (piece.state === 'home' && piece.position >= 0 && piece.position < HOME_PATH[piece.color].length) ? HOME_PATH[piece.color][piece.position] : null;
                    return pieceCoords && pieceCoords.row === r && pieceCoords.col === c;
                });
                const isCellSafeAndOccupied = cell.isSafe && piecesOnCell.length > 0;
                
                return (
                    <div key={`${r}-${c}`} className={cellClass}>
                        {cell.isSafe && <StarIcon className={`absolute inset-2 text-slate-600/50 transition-all duration-300 ${isCellSafeAndOccupied ? 'text-yellow-300/80 scale-125' : ''}`} />}
                    </div>
                );
            }))}
            {players.flatMap(player => player.pieces.map(piece => 
                <PieceComponent 
                    key={`${piece.color}-${piece.id}`} 
                    piece={piece}
                    isMovable={gamePhase === 'moving' && movablePieces.includes(piece.id)}
                    onClick={() => movePiece(piece.id)}
                    style={getPieceStyle(piece)}
                    animationTrigger={animationEvents[`${piece.color}-${piece.id}`]}
                    onCaptureAnimationEnd={handleCaptureAnimationEnd}
                />
            ))}
        </div>
    );
    
    if (gamePhase === 'setup') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-4">
                <h1 className="text-6xl font-bold mb-4 text-indigo-400">Ludo King</h1>
                <p className="text-xl mb-8 text-slate-400">Choose the number of players to begin</p>
                <div className="flex space-x-4">
                    {[2, 3, 4].map(num => (
                        <button key={num} onClick={() => startGame(num)} className="px-8 py-4 bg-indigo-600 rounded-lg text-2xl font-bold hover:bg-indigo-500 transition-colors shadow-lg">
                            {num} Players
                        </button>
                    ))}
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center bg-slate-900 text-white p-4 lg:space-x-8">
            <audio ref={musicRef} src={BG_MUSIC} />
            <div className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl aspect-square mb-4 lg:mb-0">
                {renderBoard()}
            </div>

            <div className="w-full lg:w-96 flex flex-col space-y-4">
                <div className="absolute top-4 right-4 flex space-x-2">
                    <button onClick={() => setIsMusicMuted(!isMusicMuted)} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600">
                        {isMusicMuted ? <MusicOffIcon className="w-6 h-6"/> : <MusicOnIcon className="w-6 h-6"/>}
                    </button>
                    <button onClick={() => setIsMuted(!isMuted)} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600">
                        {isMuted ? <SoundOffIcon className="w-6 h-6"/> : <SoundOnIcon className="w-6 h-6"/>}
                    </button>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg shadow-lg border border-slate-700 text-center">
                    <h2 className="text-xl font-bold text-indigo-400 mb-2">Game Status</h2>
                    <div className="flex items-center justify-center space-x-2 text-lg mb-2">
                        <ClockIcon className="w-6 h-6" />
                        <span>{formatTime(elapsedTime)}</span>
                    </div>
                    <p className={`text-lg font-semibold min-h-[2.5em] ${winner ? COLOR_CLASSES[winner].text : ''}`}>{message}</p>
                     {winner && (
                         <button onClick={() => setGamePhase('setup')} className="mt-2 px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-500">
                             Play Again
                         </button>
                     )}
                </div>

                <div className="p-4 bg-slate-800 rounded-lg shadow-lg border border-slate-700">
                    <DiceComponent 
                        value={diceValue} 
                        isRolling={isRolling}
                        onClick={handleDiceRoll}
                        canRoll={gamePhase === 'rolling' && !winner}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                     {players.map(player => (
                        <div key={player.color} className={`p-3 rounded-lg shadow-md border-2 transition-all duration-300 ${currentPlayer?.color === player.color && gamePhase !== 'finished' ? `shadow-2xl scale-105 border-${player.color}-400` : `border-slate-700 bg-slate-800`}`}>
                             <h3 className={`font-bold text-lg mb-2 flex items-center ${COLOR_CLASSES[player.color].text}`}>
                                <span className={`w-4 h-4 rounded-full mr-2 ${COLOR_CLASSES[player.color].bg}`}></span>
                                Player {player.color.charAt(0).toUpperCase() + player.color.slice(1)}
                                {winner === player.color && <CrownIcon className="w-5 h-5 ml-2 text-yellow-400" />}
                             </h3>
                            <div className="text-sm space-y-1 text-slate-300">
                                <p className="flex items-center"><TrophyIcon className="w-4 h-4 mr-2 text-yellow-500"/> Wins: {playerStats[player.color].gamesWon}</p>
                                <p className="flex items-center"><CaptureIcon className="w-4 h-4 mr-2 text-red-500"/> Captures: {playerStats[player.color].piecesCaptured}</p>
                                <p className="flex items-center"><HomeIcon className="w-4 h-4 mr-2 text-green-500"/> Home: {playerStats[player.color].piecesSentHome}</p>
                            </div>
                        </div>
                     ))}
                </div>
                 <button onClick={resetStats} className="w-full mt-2 px-4 py-2 text-sm bg-red-800/80 rounded hover:bg-red-700/80">
                     Reset All Stats
                 </button>
            </div>
        </div>
    );
};

export default App;
