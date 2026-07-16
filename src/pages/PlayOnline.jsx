import { useState, useEffect } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import { db, auth } from '../firebase';
import { ref, onValue, set, update, push, get } from 'firebase/database';
import { Clock, PlusSquare, Grid, Users, SquareArrowLeft, SquareArrowRight, ArrowLeftToLine, ArrowRightToLine, Flag, Divide, Activity } from 'lucide-react';

export default function PlayOnline() {
  const [game, setGame] = useState(new Chess());
  const [matchId, setMatchId] = useState('');
  const [status, setStatus] = useState('Idle');
  const [playerColor, setPlayerColor] = useState('w');
  const [moveHistory, setMoveHistory] = useState([]);
  const [optionSquares, setOptionSquares] = useState({});


  const userName = auth.currentUser
    ? (auth.currentUser.displayName || auth.currentUser.email.split('@')[0])
    : 'ashwiyh';

  
    

  // ================================
  // N8N NOTIFICATION FUNCTION
  // ================================

 

  // ================================
  // FIREBASE LISTENER
  // ================================

  useEffect(() => {
    if (!matchId) return;
    const matchRef = ref(db, 'matches/' + matchId);
    const unsub = onValue(matchRef, (snapshot) => {
      const data = snapshot.val();
      if (data && data.fen) {
        const newGame = new Chess();
        newGame.load(data.fen);
        setGame(newGame);
        setMoveHistory(newGame.history());

        if (data.status === 'playing' && status === 'Waiting') {
          setStatus('Playing');
          // Notify when match starts
                    
  
        }

        // Notify when game is over
        
      }
    });
    return () => unsub();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId]);

  // ================================
  // FIND MATCH
  // ================================

  const findMatch = async () => {
    try {
      setStatus('Searching...');
      const matchesRef = ref(db, 'matches');
      const snapshot = await get(matchesRef);
      let foundMatchId = null;

      if (snapshot.exists()) {
        const matches = snapshot.val();
        for (const [id, match] of Object.entries(matches)) {
          if (match.status === 'waiting') {
            foundMatchId = id;
            break;
          }
        }
      }

      if (foundMatchId) {
        const matchRef = ref(db, 'matches/' + foundMatchId);
        await update(matchRef, { status: 'playing', guest: userName });
        setMatchId(foundMatchId);
        setPlayerColor('b');
        setStatus('Playing');
      } else {
        const newMatchRef = push(ref(db, 'matches'));
        const id = newMatchRef.key;
        await set(newMatchRef, {
          fen: new Chess().fen(),
          status: 'waiting',
          host: userName
        });
        setMatchId(id);
        setPlayerColor('w');
        setStatus('Waiting');
      }
    } catch (error) {
      console.error(error);
      setStatus('Idle');
    }
  };

  // ================================
  // MOVE OPTIONS
  // ================================

  function getMoveOptions(square) {
    if (game.turn() !== playerColor || status !== 'Playing') return;
    const moves = game.moves({ square, verbose: true });
    if (moves.length === 0) {
      setOptionSquares({});
      return;
    }
    const newSquares = {};
    moves.map((move) => {
      newSquares[move.to] = {
        background: 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
        borderRadius: '50%'
      };
      return move;
    });
    newSquares[square] = { background: 'rgba(255, 255, 51, 0.5)' };
    setOptionSquares(newSquares);
  }

  // ================================
  // ON DROP
  // ================================

  function onDrop(sourceSquare, targetSquare) {
    setOptionSquares({});
    if (game.turn() !== playerColor || status !== 'Playing') return false;
    const gameCopy = new Chess(game.fen());
    try {
      if (gameCopy.move({ from: sourceSquare, to: targetSquare, promotion: 'q' })) {
        setGame(gameCopy);
        update(ref(db, 'matches/' + matchId), { fen: gameCopy.fen() });
        return true;
      }
    } catch (e) {
      return false;
    }
    return false;
  }

  // ================================
  // UI
  // ================================

  return (
    <div className="game-layout">

      <div className="board-column" style={{ opacity: status === 'Playing' ? 1 : 0.5, pointerEvents: status === 'Playing' ? 'auto' : 'none' }}>

        {/* Opponent Banner */}
        <div className="player-banner">
          <div className="player-info">
            <div className="player-avatar" style={{ background: 'url(/magnus_profile.png)', filter: 'grayscale(100%)', backgroundSize: 'cover' }}></div>
            <div className="player-name">
              Opponent
              <div className="connection-bars">
                <div className="bar-active"></div>
                <div className="bar-active"></div>
                <div className="bar-active"></div>
                <div className="bar-active"></div>
              </div>
            </div>
          </div>
          <div className={`player-clock ${game.turn() !== playerColor && status === 'Playing' ? 'active' : ''}`}>
            10:00
          </div>
        </div>

        {/* Board */}
        <div
  style={{
    width: '100%',
    maxWidth: '620px',
    aspectRatio: '1/1',
    position: 'relative',
    margin: '0 auto'
  }}>
          <Chessboard
            position={game.fen()}
            onPieceDrop={onDrop}
            boardOrientation={playerColor === 'w' ? 'white' : 'black'}
            onPieceDragBegin={(piece, sourceSquare) => getMoveOptions(sourceSquare)}
            onSquareClick={(square) => getMoveOptions(square)}
            customSquareStyles={optionSquares}
            customDarkSquareStyle={{ backgroundColor: 'var(--board-dark)' }}
            customLightSquareStyle={{ backgroundColor: 'var(--board-light)' }}
            animationDuration={200}
          />
        </div>

        {/* Local Player Banner */}
        <div className="player-banner">
          <div className="player-info">
            <img src="/magnus_profile.png" alt="You" className="player-avatar" style={{ filter: 'grayscale(100%) brightness(0.7)' }} />
            <div className="player-name">
              {userName} 🇮🇳
              <div className="connection-bars">
                <div className="bar-active"></div>
                <div className="bar-active"></div>
                <div className="bar-active"></div>
                <div className="bar-inactive"></div>
              </div>
            </div>
          </div>
          <div className={`player-clock ${game.turn() === playerColor && status === 'Playing' ? 'active' : ''}`}>
            10:00
          </div>
        </div>

      </div>

      {/* Panel */}
      <div className="panel-column">
        <div className="panel-top-tabs">
          <div className="top-tab active"><Clock size={20} /> Play</div>
          <div className="top-tab"><PlusSquare size={20} /> New Game</div>
          <div className="top-tab"><Grid size={20} /> Games</div>
          <div className="top-tab"><Users size={20} /> Players</div>
        </div>

        <div className="panel-sub-tabs">
          <div className="sub-tab active">Moves</div>
          <div className="sub-tab">Info</div>
        </div>

        <div className="moves-list-container" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '8px 16px', background: '#302e2b', fontSize: '0.85rem', color: '#c3c2c1' }}>
            {status === 'Playing' ? 'Standard Game' : 'Matchmaking'}
          </div>

          {status !== 'Playing' ? (
            <div style={{ padding: '32px 16px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
              {status === 'Idle' && (
                <>
                  <h2 style={{ color: 'white', fontSize: '1.4rem' }}>Play Online</h2>
                  <p style={{ color: 'var(--text-muted)' }}>Play a 10 min game against a random online opponent.</p>
                  <button className="btn-primary" onClick={findMatch} style={{ width: '200px' }}>
                    Play
                  </button>
                </>
              )}
              {(status === 'Waiting' || status === 'Searching...') && (
                <>
                  <h2 style={{ color: 'white', fontSize: '1.4rem' }}>Finding Opponent</h2>
                  <Activity size={40} color="var(--accent-green)" style={{ animation: 'pulse 1.5s infinite' }} />
                  <p style={{ color: 'var(--text-muted)' }}>Waiting in queue...</p>
                </>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {moveHistory.length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Game started! {playerColor === 'w' ? 'You play White.' : 'You play Black.'}
                </div>
              ) : (
                moveHistory.reduce((result, value, index, array) => {
                  if (index % 2 === 0) result.push(array.slice(index, index + 2));
                  return result;
                }, []).map((pair, idx) => (
                  <div key={idx} className={`move-row ${idx % 2 === 0 ? 'even' : 'odd'}`}>
                    <div className="move-num">{idx + 1}.</div>
                    <div className="move-algebraic">{pair[0]}</div>
                    <div className="move-algebraic">{pair[1] || ''}</div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="panel-controls">
          <div className="arrow-row">
            <div className="arrow-btn"><ArrowLeftToLine size={20} /></div>
            <div className="arrow-btn"><SquareArrowLeft size={20} /></div>
            <div className="arrow-btn"><SquareArrowRight size={20} /></div>
            <div className="arrow-btn"><ArrowRightToLine size={20} /></div>
          </div>
          <div className="action-row">
            <button className="action-btn" disabled={status !== 'Playing'} style={{ opacity: status === 'Playing' ? 1 : 0.3 }}>
              <Divide size={16} /> ½ Draw
            </button>
            <button className="action-btn" disabled={status !== 'Playing'} style={{ opacity: status === 'Playing' ? 1 : 0.3 }}>
              <Flag size={16} /> Resign
            </button>
          </div>
          <div style={{ textAlign: 'center', marginTop: '4px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px', color: 'var(--text-light)', textTransform: 'uppercase', marginBottom: '4px' }}>
              Online Match
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {status === 'Playing' ? `Opponent vs. ${userName}` : 'Waiting for Match'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}