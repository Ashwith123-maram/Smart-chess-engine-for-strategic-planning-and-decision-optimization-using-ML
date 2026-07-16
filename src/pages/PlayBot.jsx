import { useState, useEffect, useRef } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import ChessCoach from '../components/ChessCoach';
import {
  getBestMove,
  findThreats,
  evaluatePosition
} from '../utils/chessEngine';
import {
  MousePointerClick,
  Play as PlayIcon,
  History,
  Users,
  SquareArrowLeft,
  SquareArrowRight,
  ArrowLeftToLine,
  ArrowRightToLine,
  Flag,
  Divide,
  PlusSquare,
  Mic,
  Globe
} from 'lucide-react';

import { auth } from '../firebase';
import { addGameToSession, checkStreakBreak } from '../utils/notificationService';

export default function PlayBot() {
  const [evaluation, setEvaluation] = useState(0);
  const [threats, setThreats] = useState([]);
  const [bestMoveData, setBestMoveData] = useState(null);

  const [game, setGame] = useState(new Chess());
  const [coachMsg, setCoachMsg] = useState('');
  const [optionSquares, setOptionSquares] = useState({});
  const [moveHistory, setMoveHistory] = useState([]);
  const [playerTime, setPlayerTime] = useState(600);
  const [botTime, setBotTime] = useState(600);
  const [hasStarted, setHasStarted] = useState(false);
  const [isDanger, setIsDanger] = useState(false);
  const [savedGame, setSavedGame] = useState(false);
  const [lang, setLang] = useState('en');
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');

  const layoutRef = useRef(null);
  const dangerAudioRef = useRef(null);

  const coachName = localStorage.getItem('checkmatex_coach') || 'Anna';
  const coachImage = coachName === 'Magnus' ? '/magnus_profile.png' : '/anna_profile.png';

  const userName = auth.currentUser
    ? (auth.currentUser.displayName || auth.currentUser.email?.split('@')[0] || 'Player')
    : 'ashwiyh';

  const userEmail = auth.currentUser
    ? auth.currentUser.email
    : 'ashwithr17@gmail.com';

  const turnRef = useRef(game.turn());
  const isPlayingRef = useRef(false);

  useEffect(() => {
    turnRef.current = game.turn();
    isPlayingRef.current = hasStarted && !game.isGameOver() && !game.isDraw();
  }, [hasStarted, game]);

  // ================================
  // ANALYSIS + THREATS HOOK
  // ================================
  useEffect(() => {
    const isPlayerTurn = game.turn() === 'w';
    
    // 1. Eval
    setEvaluation(evaluatePosition(game));
    
    // 2. Threats
    const currentThreats = findThreats(game, game.turn());
    setThreats(currentThreats);

    if (currentThreats.length > 0 && isPlayerTurn && dangerAudioRef.current) {
        dangerAudioRef.current.play().catch(e => console.log('Audio overlap'));
    }

    // 3. Best Move (for player's turn)
    if (isPlayerTurn && !game.isGameOver()) {
       const bm = getBestMove(game);
       setBestMoveData(bm);
    } else {
       setBestMoveData(null);
    }
  }, [game.fen()]);

  // ================================
  // SAVE MATCH + SESSION + STREAK
  // ================================
  useEffect(() => {
    if ((game.isGameOver() || game.isDraw()) && moveHistory.length > 0 && !savedGame) {
      let isDraw = false;
      let isWin = false;
      try { isDraw = game.isDraw(); } catch (e) { }
      try { isWin = game.isCheckmate() && game.turn() === 'b'; } catch (e) { }

      const matchResult = isDraw ? 'Draw' : isWin ? 'Win' : 'Loss';

      const existingHist = JSON.parse(localStorage.getItem('checkmatex_game_history') || '[]');
      const newGame = {
        players: [
          { name: userName, rating: 1200, country: '🇮🇳' },
          { name: coachName, rating: coachName === 'Magnus' ? 2882 : 2450, country: coachName === 'Magnus' ? '🇳🇴' : '🇸🇪' }
        ],
        result: isDraw ? '½ ‐ ½' : isWin ? '1 - 0' : '0 - 1',
        resultNum: isDraw ? 0.5 : isWin ? 1 : 0,
        moves: Math.ceil(moveHistory.length / 2),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        accuracy: isWin ? '95.4' : isDraw ? '82.1' : '65.3'
      };
      localStorage.setItem('checkmatex_game_history', JSON.stringify([newGame, ...existingHist]));

      // ADD TO SESSION + CHECK STREAK
      addGameToSession(matchResult);
      checkStreakBreak(userName, userEmail);

      setSavedGame(true);
    }
  }, [game, moveHistory, savedGame, userName, coachName, userEmail]);

  // ================================
  // TIMER
  // ================================
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPlayingRef.current) return;
      if (turnRef.current === 'w') {
        setPlayerTime(prev => Math.max(0, prev - 1));
      } else {
        setBotTime(prev => Math.max(0, prev - 1));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      const filtered = allVoices.filter(v => v.lang.startsWith(lang));
      setVoices(filtered.length > 0 ? filtered : allVoices.filter(v => v.lang.startsWith('en')));
    };
    updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
  }, [lang]);

  useEffect(() => {
    if (coachMsg) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(coachMsg);
      const availableVoices = window.speechSynthesis.getVoices();
      let selectedVoice;
      if (selectedVoiceURI) selectedVoice = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
      if (!selectedVoice) selectedVoice = availableVoices.find(v => v.lang.startsWith(lang));
      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.pitch = 1.0;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  }, [coachMsg, lang, selectedVoiceURI]);

  const formatTime = (timeInSeconds) => {
    const m = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
    const s = (timeInSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const parseSanToSpeech = (san, colorFlag) => {
    let text = san.replace('+', ' check').replace('#', ' checkmate');
    text = text.replace('x', ' takes on ');
    const pieces = { N: 'Knight', B: 'Bishop', R: 'Rook', Q: 'Queen', K: 'King' };
    const firstChar = text.charAt(0);
    if (pieces[firstChar]) {
      text = text.replace(firstChar, pieces[firstChar] + ' to ');
    } else {
      text = 'Pawn to ' + text;
    }
    const wAdjectives = ['Solid.', 'Interesting.', 'Nice move.', 'Good strategy.'];
    const bAdjectives = ['Watch this.', 'My response.', 'Careful now.', 'Your king is exposed.'];
    const randomAdj = colorFlag === 'w'
      ? wAdjectives[Math.floor(Math.random() * wAdjectives.length)]
      : bAdjectives[Math.floor(Math.random() * bAdjectives.length)];
    return `${text}. ${randomAdj}`;
  };

  function getMoveOptions(square) {
    const moves = game.moves({ square, verbose: true });
    if (moves.length === 0) { setOptionSquares({}); return; }
    const newSquares = {};
    moves.map((move) => {
      newSquares[move.to] = { background: 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)', borderRadius: '50%' };
      return move;
    });
    newSquares[square] = { background: 'rgba(255, 255, 51, 0.5)' };
    setOptionSquares(newSquares);
  }

  function makeBotMove(currentGameState) {
    const possibleMoves = currentGameState.moves();
    if (currentGameState.isGameOver() || currentGameState.isDraw() || possibleMoves.length === 0) return;
    const randomIdx = Math.floor(Math.random() * possibleMoves.length);
    const moveStr = possibleMoves[randomIdx];
    setTimeout(() => {
      const gameCopy = new Chess(currentGameState.fen());
      const moveDetails = gameCopy.move(moveStr);
      setGame(gameCopy);
      setMoveHistory(gameCopy.history());
      const msg = parseSanToSpeech(moveDetails.san, 'b');
      setCoachMsg(msg);
    }, 600);
  }

  function onDrop(sourceSquare, targetSquare) {
    setOptionSquares({});
    const gameCopy = new Chess(game.fen());
    try {
      const move = gameCopy.move({ from: sourceSquare, to: targetSquare, promotion: 'q' });
      if (move === null) return false;
      setGame(gameCopy);
      setMoveHistory(gameCopy.history());
      setIsDanger(false);
      const playerMsg = parseSanToSpeech(move.san, 'w');
      setCoachMsg(playerMsg);
      if (!gameCopy.isGameOver() && !gameCopy.isDraw()) makeBotMove(gameCopy);
      return true;
    } catch (e) {
      return false;
    }
  }

  // ================================
  // ACTIVE INTERACTIVE HANDLERS
  // ================================
  const undoMove = () => {
    const gameCopy = new Chess(game.fen());
    gameCopy.undo(); // Undo bot
    gameCopy.undo(); // Undo player
    setGame(gameCopy);
    setMoveHistory(gameCopy.history());
  };

  const restartGame = () => {
    setGame(new Chess());
    setMoveHistory([]);
    setCoachMsg('');
    setPlayerTime(600);
    setBotTime(600);
    setIsDanger(false);
    setSavedGame(false);
    window.speechSynthesis.cancel();
  };

  const claimDraw = () => {
    if (confirm("Claim draw by mutual agreement?")) {
      alert("Game drawn by agreement.");
      restartGame();
    }
  };

  const resignGame = () => {
    if (confirm("Are you sure you want to resign?")) {
      alert(`You resigned. GM ${coachName} wins!`);
      restartGame();
    }
  };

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

  return (
    <div className={`game-layout ${threats.length > 0 ? 'danger-bg' : ''}`} ref={layoutRef}>
      {/* Danger Audio */}
      <audio ref={dangerAudioRef} src="https://actions.google.com/sounds/v1/alarms/submarine_dive_horn.ogg" preload="auto" />

      <div className="board-column">
        {/* Opponent Banner */}
        <div className="player-banner">
          <div className="player-info">
            <img src={coachImage} alt="Coach Avatar" className="player-avatar" />
            <div className="player-name">
              GM {coachName}
              <div className="connection-bars">
                <div className="bar-active"></div><div className="bar-active"></div><div className="bar-active"></div><div className="bar-active"></div>
              </div>
            </div>
          </div>
          <div className={`player-clock ${game.turn() === 'b' ? 'active' : ''}`}>{formatTime(botTime)}</div>
        </div>

        {/* Flat 2D Board */}
        <div style={{ width: '100%', aspectRatio: '1/1', position: 'relative' }}>
          {!hasStarted && (
            <div style={{
              position: 'absolute', inset: 0, zIndex: 10,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.6)',
              borderRadius: '4px'
            }}>
              <button onClick={() => setHasStarted(true)} className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <MousePointerClick size={20} />
                Start Game
              </button>
            </div>
          )}
          <Chessboard 
             position={game.fen()} 
             onPieceDrop={hasStarted ? onDrop : () => false}
             onPieceDragBegin={(piece, sq) => hasStarted && getMoveOptions(sq)}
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
          <div className={`player-clock ${game.turn() === 'w' && hasStarted ? 'active' : ''}`}>{formatTime(playerTime)}</div>
        </div>
      </div>

      {/* Right Sidebar panel */}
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
             <div style={{fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.5px', color: 'white', textTransform: 'uppercase', marginBottom: '4px'}}>Bot Match</div>
             <div style={{fontSize: '0.85rem', color: '#c3c2c1'}}>{userName} vs. GM {coachName}</div>
          </div>
        </div>
      </div>

    </div>
  );
}