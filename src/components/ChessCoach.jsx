import React, { useState, useEffect } from 'react';
import { Lightbulb, AlertTriangle, Activity, ChevronRight, ChevronDown } from 'lucide-react';

export default function ChessCoach({ evaluation, threat, bestMove, isPlayerTurn }) {
  const [expanded, setExpanded] = useState(true);

  // Audio synthesis effect
  useEffect(() => {
     if (!isPlayerTurn) return; // Only speak on player's turn to avoid spamming
     
     let msg = '';
     if (threat) {
        msg += "Danger! " + threat.message + " ";
     }
     if (bestMove) {
        msg += "I suggest " + bestMove.move.san + ". " + bestMove.reason;
     }

     if (msg) {
        window.speechSynthesis.cancel(); // Stop current speech
        const utterance = new SpeechSynthesisUtterance(msg);
        
        // Find a good voice (preferably female/coach like)
        const voices = window.speechSynthesis.getVoices();
        let voice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Samantha')));
        if (voice) utterance.voice = voice;
        
        utterance.rate = 1.0;
        window.speechSynthesis.speak(utterance);
     }
  }, [threat, bestMove, isPlayerTurn]);

  return (
    <div className={`coach-panel glass-panel ${threat ? 'danger-state' : ''}`}>
      <div className="coach-header" onClick={() => setExpanded(!expanded)}>
        <div className="coach-avatar-container">
          <img src="/anna_profile.png" alt="Coach" className="coach-avatar" onError={(e) => { e.target.src = 'https://i.pravatar.cc/100?img=47' }} />
          <div className="status-dot"></div>
        </div>
        <div className="coach-title">
          <h4>AI Coach</h4>
          <span className="coach-status">{isPlayerTurn ? 'Analyzing...' : 'Waiting...'}</span>
        </div>
        <div className="coach-toggle">
          {expanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </div>
      </div>

      {expanded && (
        <div className="coach-content">
          
          <div className="eval-section">
            <Activity size={16} className="text-muted" />
            <span className="eval-text">
              {evaluation > 1 
                ? "You have a solid advantage." 
                : evaluation < -1 
                  ? "You are trailing slightly." 
                  : "The position is roughly equal."}
            </span>
          </div>

          {threat && (
            <div className="threat-box">
              <div className="threat-title">
                <AlertTriangle size={18} color="#ff4b4b" />
                <span>Immediate Threat!</span>
              </div>
              <p className="threat-desc">{threat.message}</p>
            </div>
          )}

          {isPlayerTurn && bestMove && (
            <div className="move-box">
              <div className="move-title">
                <Lightbulb size={18} color="#81b64c" />
                <span>Suggested Move</span>
              </div>
              <div className="move-suggestion">
                <span className="move-san">{bestMove.move.san}</span>
              </div>
              <p className="move-desc">{bestMove.reason}</p>
            </div>
          )}

          {!isPlayerTurn && (
             <p className="waiting-text">Opponent is thinking...</p>
          )}

        </div>
      )}
    </div>
  );
}
