import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import AuthPage from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import PlayHub from './pages/PlayHub';
import PlayBot from './pages/PlayBot';
import PlayOnline from './pages/PlayOnline';
import Learn from './pages/Learn';
import PlayPremium3D from './pages/PlayPremium3D';
import Settings from './pages/Settings';

import {
  setupSessionListener,
} from './utils/notificationService';

import './index.css';

function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // AI Coach Message
  const [coachMessage, setCoachMessage] = useState('');

  // Match History
  const [matchHistory, setMatchHistory] = useState([]);

  // =========================
  // N8N WEBHOOK AUTOMATION
  // =========================
  useEffect(() => {

    const sendMatchData = async () => {

      try {

        const response = await fetch(
          'http://localhost:5678/webhook-test/checkmatex-match',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              username: 'ashwiyh',
              opponent: 'Anna Coach',
              result: 'Win',
              moves: 42,
              streak: 5,
              timestamp: new Date(),
            }),
          }
        );

        const text = await response.text();

        const data = JSON.parse(text);

        console.log('N8N RESPONSE:', data);

        // AI Coach Message
        setCoachMessage(data.coachMessage);

        // Match History
        if (data.history) {

          if (typeof data.history === 'string') {
            setMatchHistory(JSON.parse(data.history));
          } else {
            setMatchHistory(data.history);
          }

        }

      } catch (error) {

        console.log('Webhook Error:', error);

      }
    };

    sendMatchData();

  }, []);

  // =========================
  // AUTH + THEME LOGIC
  // =========================
  useEffect(() => {

    const applyTheme = () => {

      const theme =
        localStorage.getItem('checkmatex_theme') ||
        'Black & White (Monochrome)';

      let light = '#ebecd0',
        dark = '#739552';

      switch (theme) {

        case 'Black & White (Monochrome)':
          light = '#e0e0e0';
          dark = '#888888';
          break;

        case 'Premium Isometric Beige':
          light = '#f5f5dc';
          dark = '#c2a077';
          break;

        case 'Classic Wood':
          light = '#f0d9b5';
          dark = '#b58863';
          break;

        case 'blue':
          light = '#dee3e6';
          dark = '#8ca2ad';
          break;

        case 'neon':
          light = '#222222';
          dark = '#ff80c5';
          break;

        default:
          light = '#ebecd0';
          dark = '#739552';
      }

      document.documentElement.style.setProperty(
        '--board-light',
        light
      );

      document.documentElement.style.setProperty(
        '--board-dark',
        dark
      );
    };

    applyTheme();

    window.addEventListener('themeChange', applyTheme);

    const safetyTimeout = setTimeout(() => {
      const guestId = localStorage.getItem('checkmatex_guest');
      if (guestId) {
        setUser({
          uid: guestId,
          isGuest: true,
          email: 'Guest Player',
        });
      }
      setLoading(false);
    }, 1500);

    const unsub = onAuthStateChanged(auth, (u) => {
      clearTimeout(safetyTimeout);

      if (!u) {

        const guestId = localStorage.getItem('checkmatex_guest');

        if (guestId) {

          setUser({
            uid: guestId,
            isGuest: true,
            email: 'Guest Player',
          });

        } else {

          setUser(null);

        }

      } else {

        setUser(u);

        const username =
          u.displayName ||
          u.email?.split('@')[0] ||
          'Player';

        const email =
          u.email ||
          '';

        setupSessionListener(
          username,
          email
        );

      }

      setLoading(false);

    });

    return () => {

      unsub();
      clearTimeout(safetyTimeout);

      window.removeEventListener(
        'themeChange',
        applyTheme
      );

    };

  }, []);

  // =========================
  // LOADING SCREEN
  // =========================
  if (loading) {

    return (
      <div
        style={{
          display: 'flex',
          height: '100vh',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <h2 className="title-glow">
          Loading CheckmateX...
        </h2>
      </div>
    );
  }

  // =========================
  // MAIN UI
  // =========================
  return (

    <>

      {/* AI COACH CARD */}
      {coachMessage && (

        <div
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#111',
            color: 'white',
            padding: '20px',
            borderRadius: '14px',
            width: '340px',
            zIndex: 9999,
            boxShadow: '0 0 20px rgba(0,0,0,0.5)',
            border: '1px solid #333',
          }}
        >

          <h3
            style={{
              marginBottom: '10px',
              color: '#8bc34a',
              fontSize: '20px',
            }}
          >
            ♟️ AI Coach
          </h3>

          <p
            style={{
              fontSize: '14px',
              lineHeight: '1.7',
              color: '#ddd',
            }}
          >
            {coachMessage}
          </p>

        </div>

      )}

      {/* MATCH HISTORY CARD */}
      {matchHistory.length > 0 && (

        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: '#111',
            color: 'white',
            padding: '20px',
            borderRadius: '14px',
            width: '340px',
            zIndex: 9999,
            boxShadow: '0 0 20px rgba(0,0,0,0.5)',
            border: '1px solid #333',
          }}
        >

          <h3
            style={{
              marginBottom: '15px',
              color: '#03a9f4',
            }}
          >
            📜 Match History
          </h3>

          {matchHistory.map((match, index) => (

            <div
              key={index}
              style={{
                marginBottom: '12px',
                padding: '12px',
                borderRadius: '10px',
                background: '#1b1b1b',
              }}
            >

              <p><strong>Player:</strong> {match.player}</p>

              <p><strong>Opponent:</strong> {match.opponent}</p>

              <p><strong>Result:</strong> {match.result}</p>

              <p><strong>Moves:</strong> {match.moves}</p>

              <p><strong>Streak:</strong> {match.streak}</p>

            </div>

          ))}

        </div>

      )}

      <BrowserRouter>

        <Routes>

          <Route
            path="/auth"
            element={
              !user ? (
                <AuthPage />
              ) : (
                <Navigate to="/" />
              )
            }
          />

          <Route
            path="/onboarding"
            element={
              user ? (
                <Onboarding />
              ) : (
                <Navigate to="/auth" />
              )
            }
          />

          <Route
            path="/"
            element={
              user ? (
                <Dashboard />
              ) : (
                <Navigate to="/auth" />
              )
            }
          >

            <Route
              index
              element={<DashboardHome />}
            />

            <Route
              path="play"
              element={<PlayHub />}
            />

            <Route
              path="bot"
              element={<PlayBot />}
            />

            <Route
              path="learn"
              element={<Learn />}
            />

            <Route
              path="settings"
              element={<Settings />}
            />

            <Route
              path="online"
              element={<PlayOnline />}
            />

            <Route
              path="premium"
              element={<PlayPremium3D />}
            />

          </Route>

        </Routes>

      </BrowserRouter>

    </>

  );
}

export default App;