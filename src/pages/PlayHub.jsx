import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Users, Eye, GraduationCap, Copy, MessageCircle, Mail, Share2, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PlayHub() {
  const navigate = useNavigate();
  const [showShare, setShowShare] = useState(false);
  const [gameLink, setGameLink] = useState('');
  const [gameId, setGameId] = useState('');

  // ================================
  // HANDLE MODE SELECT
  // ================================

  const handleModeSelect = (card) => {
    if (card.title === 'Play with Friend') {
      const gid = Math.random().toString(36).substring(2, 9);
      const link = `${window.location.origin}${card.route}?game=${gid}`;

      setGameId(gid);
      setGameLink(link);
      setShowShare(true);
    } else {
      navigate(card.route);
    }
  };

  // ================================
  // CARDS
  // ================================

  const cards = [
    {
      title: 'Play with Friend',
      desc: 'Challenge a human opponent online.',
      icon: <Users size={40} />,
      route: '/online',
      color: '#4a90e2'
    },
    {
      title: 'Play with Coach',
      desc: 'Get guided feedback from your AI coach Anna in 3D.',
      icon: <GraduationCap size={40} />,
      route: '/premium',
      color: 'var(--accent-green)'
    },
    {
      title: 'Play with Bot',
      desc: 'Test your skills against Stockfish.',
      icon: <Bot size={40} />,
      route: '/bot',
      color: '#f39c12'
    },
    {
      title: 'Spectate Matches',
      desc: 'Watch Grandmasters play live.',
      icon: <Eye size={40} />,
      route: '/',
      color: '#9b59b6'
    },
  ];

  // ================================
  // UI
  // ================================

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '900px',
        margin: '0 auto',
        padding: '2rem'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1
          className="title-glow"
          style={{
            fontSize: '3rem',
            marginBottom: '1rem'
          }}
        >
          Play Hub
        </h1>

        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.1rem',
            marginBottom: '3rem'
          }}
        >
          Select your game mode and start dominating the board.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              whileHover={{
                scale: 1.02,
                translateY: -5
              }}
              whileTap={{
                scale: 0.98
              }}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: i * 0.1
              }}
              onClick={() => handleModeSelect(card)}
              style={{
                background: 'var(--bg-panel)',
                padding: '2rem',
                borderRadius: '12px',
                cursor: 'pointer',
                borderTop: `4px solid ${card.color}`,
                boxShadow:
                  '0 10px 30px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
              }}
            >
              <div
                style={{
                  background:
                    'rgba(255,255,255,0.05)',
                  padding: '20px',
                  borderRadius: '50%',
                  color: card.color
                }}
              >
                {card.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '8px'
                  }}
                >
                  {card.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem'
                  }}
                >
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Share Modal */}
      {showShare && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
          }}
        >
          <div
            className="glass-panel"
            style={{
              width: '90%',
              maxWidth: '400px',
              background: '#111',
              border: '1px solid #333'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.2rem'
                }}
              >
                Share Match Link
              </h3>

              <X
                size={20}
                style={{
                  cursor: 'pointer',
                  color: '#888'
                }}
                onClick={() =>
                  setShowShare(false)
                }
              />
            </div>

            <input
              type="text"
              readOnly
              value={gameLink}
              style={{
                width: '100%',
                padding: '12px',
                background: '#222',
                color: '#fff',
                border: '1px solid #333',
                borderRadius: '6px',
                marginBottom: '16px'
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                marginBottom: '20px'
              }}
            >
              <button
                className="btn-secondary"
                onClick={() => {
                  navigator.clipboard.writeText(gameLink);
                  alert('Copied!');
                }}
              >
                <Copy size={16} /> Copy
              </button>

              <button
                className="btn-secondary"
                style={{
                  background: '#25D366'
                }}
                onClick={() =>
                  window.open(
                    `https://wa.me/?text=${encodeURIComponent(
                      'Join my CheckmateX game: ' +
                        gameLink
                    )}`
                  )
                }
              >
                <MessageCircle size={16} /> WhatsApp
              </button>

              <button
                className="btn-secondary"
                style={{
                  background: '#EA4335'
                }}
                onClick={() =>
                  window.open(
                    `mailto:?subject=Chess Match&body=${encodeURIComponent(
                      'Play me here: ' + gameLink
                    )}`
                  )
                }
              >
                <Mail size={16} /> Google Mail
              </button>

              <button
                className="btn-secondary"
                style={{
                  background: '#4a90e2'
                }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'Chess Game',
                      url: gameLink
                    });
                  }
                }}
              >
                <Share2 size={16} /> Device Share
              </button>
            </div>

            <button
              className="btn-primary"
              style={{
                width: '100%',
                background: '#fff',
                color: '#000'
              }}
              onClick={() =>
                navigate(`/online?game=${gameId}`)
              }
            >
              Enter Match Lobby
            </button>
          </div>
        </div>
      )}
    </div>
  );
}