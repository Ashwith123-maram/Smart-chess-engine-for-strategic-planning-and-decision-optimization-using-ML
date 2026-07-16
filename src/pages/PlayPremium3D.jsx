import React, { useState, useEffect, useRef } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import ChessCoach from '../components/ChessCoach';
import { MousePointerClick, Play as PlayIcon, History, Settings, Users, SquareArrowLeft, SquareArrowRight, ArrowLeftToLine, ArrowRightToLine, Flag, Divide, PlusSquare } from 'lucide-react';
import { getBestMove, findThreats, evaluatePosition } from '../utils/chessEngine';
import { auth } from '../firebase';

export default function PlayPremium3D() {
  const [game, setGame] = useState(new Chess());
  const [moveFrom, setMoveFrom] = useState('');
  const [rightClickedSquares, setRightClickedSquares] = useState({});
  const [optionSquares, setOptionSquares] = useState({});
  
  // Audio & Layout refs
  const layoutRef = useRef(null);
  const dangerAudioRef = useRef(null);
  
  // AI Coach state
  const [evaluation, setEvaluation] = useState(0);
  const [threats, setThreats] = useState([]);
  const [bestMoveData, setBestMoveData] = useState(null);

  useEffect(() => {
    // Analyze position whenever game state changes
    const isPlayerTurn = game.turn() === 'w'; // assuming player is always white for now
    
    // 1. Eval
    setEvaluation(evaluatePosition(game));
    
    // 2. Threats
    const currentThreats = findThreats(game, game.turn());
    setThreats(currentThreats);

    if (currentThreats.length > 0 && isPlayerTurn && dangerAudioRef.current) {
        dangerAudioRef.current.play().catch(e => console.log('Audio overlap'));
    }

    // 3. Best Move (if it's player's turn)
    if (isPlayerTurn && !game.isGameOver()) {
       const bm = getBestMove(game);
       setBestMoveData(bm);
    } else {
       setBestMoveData(null);
    }

  }, [game.fen()]);

  function getMoveOptions(square) {
    const moves = game.moves({
      square,
      verbose: true,
    });
    if (moves.length === 0) {
      setOptionSquares({});
      return;
    }

    const newSquares = {};
    moves.map((move) => {
      newSquares[move.to] = {
        background:
          game.get(move.to) && game.get(move.to).color !== game.get(square).color
            ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
            : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
        borderRadius: '50%',
      };
      return move;
    });
    newSquares[square] = {
      background: 'rgba(255, 255, 51, 0.5)',
    };
    setOptionSquares(newSquares);
  }

  function makeBotMove(currentGameState) {
    const possibleMoves = currentGameState.moves();
    if (currentGameState.isGameOver() || currentGameState.isDraw() || possibleMoves.length === 0) return;
    
    // We can use the getBestMove utility for the bot too, or a random move
    const bm = getBestMove(currentGameState);
    const moveStr = bm ? bm.move.san : possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
    
    setTimeout(() => {
      const gameCopy = new Chess(currentGameState.fen());
      gameCopy.move(moveStr);
      setGame(gameCopy);
    }, 600);
  }

  function onDrop(sourceSquare, targetSquare) {
    const gameCopy = new Chess(game.fen());
    try {
      const move = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q', // always promote to a queen for example simplicity
      });
      if (move === null) return false;
      
      setGame(gameCopy);
      setTimeout(() => makeBotMove(gameCopy), 200);
      setOptionSquares({});
      return true;
    } catch {
      return false;
    }
  }

  function onSquareClick(square) {
    setRightClickedSquares({});
    if (!moveFrom) {
      const hasMoveOptions = game.moves({ square, verbose: true }).length > 0;
      if (hasMoveOptions) setMoveFrom(square);
      return;
    }
    const targetSquare = square;
    const gameCopy = new Chess(game.fen());
    try {
      const move = gameCopy.move({
        from: moveFrom,
        to: targetSquare,
        promotion: 'q',
      });
      if (move) {
         setGame(gameCopy);
         setMoveFrom('');
         setTimeout(() => makeBotMove(gameCopy), 200);
      }
    } catch {
      const hasMoveOptions = game.moves({ square, verbose: true }).length > 0;
      setMoveFrom(hasMoveOptions ? square : '');
    }
  }

  function undoMove() {
      const gameCopy = new Chess(game.fen());
      gameCopy.undo(); // Undo bot
      gameCopy.undo(); // Undo player
      setGame(gameCopy);
      setOptionSquares({});
  }

  function restartGame() {
      setGame(new Chess());
      setOptionSquares({});
  }

  function claimDraw() {
    if (confirm("Claim draw by mutual agreement?")) {
      alert("Game drawn by agreement.");
      restartGame();
    }
  }

  function resignGame() {
    if (confirm("Are you sure you want to resign?")) {
      alert("You resigned. GM Anna wins!");
      restartGame();
    }
  }

  // Generate glowing squares based on coach
  const getCustomSquareStyles = () => {
     let styles = { ...optionSquares };
     
     // Highlight Danger
     if (threats.length > 0) {
        threats.forEach(t => {
           if (t.target) {
              styles[t.target] = { ...styles[t.target], ...{ boxShadow: 'inset 0 0 15px rgba(255, 75, 75, 0.9)', backgroundColor: 'rgba(255, 75, 75, 0.2)' } };
           }
        });
     }

     // Highlight Best Move Start/End
     if (bestMoveData && game.turn() === 'w') {
        const from = bestMoveData.move.from;
        const to = bestMoveData.move.to;
        styles[from] = { ...styles[from], ...{ boxShadow: 'inset 0 0 10px rgba(129, 182, 76, 0.8)' } };
        styles[to] = { ...styles[to], ...{ boxShadow: 'inset 0 0 15px rgba(129, 182, 76, 0.9)', backgroundColor: 'rgba(129, 182, 76, 0.2)' } };
     }

     return styles;
  }

  const customArrows = [];
  if (bestMoveData && game.turn() === 'w') {
     customArrows.push([bestMoveData.move.from, bestMoveData.move.to, 'rgb(129, 182, 76)']);
  }

  const isPlayerTurn = game.turn() === 'w';
  const userName = auth.currentUser ? (auth.currentUser.displayName || auth.currentUser.email?.split('@')[0] || 'Player') : 'ashwiyh';

  return (
    <div className={`game-layout ${threats.length > 0 ? 'danger-bg' : ''}`} ref={layoutRef}>
      {/* Danger Audio */}
      <audio ref={dangerAudioRef} src="https://actions.google.com/sounds/v1/alarms/submarine_dive_horn.ogg" preload="auto" />

      <div className="board-column">
        {/* Opponent Banner */}
        <div className="player-banner">
          <div className="player-info">
            <img src="/anna_profile.png" alt="Coach Avatar" className="player-avatar" />
            <div className="player-name">
              GM Anna (Coach)
              <div className="connection-bars">
                <div className="bar-active"></div><div className="bar-active"></div><div className="bar-active"></div><div className="bar-active"></div>
              </div>
            </div>
          </div>
          <div className={`player-clock ${game.turn() === 'b' ? 'active' : ''}`}>10:00</div>
        </div>

        {/* Flat 2D Board */}
        <div style={{ width: '100%', aspectRatio: '1/1', position: 'relative' }}>
          <Chessboard 
             position={game.fen()} 
             onPieceDrop={onDrop}
             onSquareClick={onSquareClick}
             onPieceDragBegin={(piece, sq) => getMoveOptions(sq)}
             onPieceDragEnd={() => setOptionSquares({})}
             customSquareStyles={getCustomSquareStyles()}
             customArrows={customArrows}
             animationDuration={300}
             customDarkSquareStyle={{ backgroundColor: 'var(--board-dark)' }}
             customLightSquareStyle={{ backgroundColor: 'var(--board-light)' }}
          />
        </div>

        {/* Local Player Banner */}
        <div className="player-banner">
          <div className="player-info">
            <div className="player-avatar" style={{background: 'url(/magnus_profile.png)', filter: 'grayscale(100%) brightness(0.7)', backgroundSize: 'cover'}}></div>
            <div className="player-name">
               {userName} 🇮🇳
               <div className="connection-bars">
                 <div className="bar-active"></div><div className="bar-active"></div><div className="bar-active"></div><div className="bar-inactive"></div>
               </div>
            </div>
          </div>
          <div className={`player-clock ${game.turn() === 'w' ? 'active' : ''}`}>10:00</div>
        </div>
      </div>

      <div className="panel-column">
        <div className="panel-top-tabs">
          <div className="top-tab active"><PlayIcon size={20} fill="currentColor" /> Play</div>
          <div className="top-tab" onClick={restartGame} style={{ cursor: 'pointer' }}><PlusSquare size={20} /> New Game</div>
          <div className="top-tab"><History size={20} /> Games</div>
          <div className="top-tab"><Users size={20} /> Players</div>
        </div>

        <div className="panel-sub-tabs">
          <div className="sub-tab active">Details</div>
          <div className="sub-tab">Evaluation</div>
        </div>

        <div className="moves-list-container" style={{display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px'}}>
           {/* Replace Moves List with the Coach Panel directly here */}
           <ChessCoach 
              evaluation={evaluation} 
              threat={threats[0]} 
              bestMove={bestMoveData} 
              isPlayerTurn={isPlayerTurn} 
           />
        </div>

        {/* Controls */}
        <div className="panel-controls">
          <div className="arrow-row">
             <div className="arrow-btn" onClick={undoMove} style={{ cursor: 'pointer' }} title="Undo"><ArrowLeftToLine size={18}/></div>
             <div className="arrow-btn"><SquareArrowLeft size={18}/></div>
             <div className="arrow-btn"><SquareArrowRight size={18}/></div>
             <div className="arrow-btn"><ArrowRightToLine size={18}/></div>
          </div>
          <div className="action-row">
             <button className="action-btn" onClick={claimDraw}><Divide size={16}/> ½ Draw</button>
             <button className="action-btn" onClick={resignGame}><Flag size={16}/> Resign</button>
          </div>
          <div style={{textAlign: 'left', padding: '12px 16px', background: '#262421'}}>
             <div style={{fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.5px', color: 'white', textTransform: 'uppercase', marginBottom: '4px'}}>Analysis Board</div>
             <div style={{fontSize: '0.85rem', color: '#c3c2c1'}}>{userName} vs. Anna Coach</div>
          </div>
        </div>
      </div>

    </div>
  );
}
