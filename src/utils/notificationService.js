// ================================
// CheckmateX Notification Service
// Handles: Session Summary + Streak Break
// ================================

const N8N_WEBHOOK = 'http://localhost:5678/webhook/checkmatex-notify';

// ================================
// SEND NOTIFICATION
// ================================

export const sendNotification = async (username, email, message) => {
  try {
    const response = await fetch(N8N_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        email,
        message,
        type: 'gmail',
      }),
    });
    const data = await response.json();
    console.log('NOTIFICATION SENT:', data);
    return true;
  } catch (e) {
    console.log('N8N ERROR:', e);
    return false;
  }
};

// ================================
// SESSION TRACKER
// Tracks games played in this session
// ================================

export const addGameToSession = (result) => {
  const session = JSON.parse(
    sessionStorage.getItem('checkmatex_session') || 
    '{"wins":0,"losses":0,"draws":0,"total":0}'
  );
  session.total += 1;
  if (result === 'Win') session.wins += 1;
  else if (result === 'Loss') session.losses += 1;
  else if (result === 'Draw') session.draws += 1;
  sessionStorage.setItem('checkmatex_session', JSON.stringify(session));
  return session;
};

export const getSessionData = () => {
  return JSON.parse(
    sessionStorage.getItem('checkmatex_session') ||
    '{"wins":0,"losses":0,"draws":0,"total":0}'
  );
};

export const clearSession = () => {
  sessionStorage.removeItem('checkmatex_session');
};

// ================================
// STREAK CHECKER
// Call this after every game
// ================================

export const checkStreakBreak = async (username, email) => {
  const today = new Date().toDateString();
  const lastPlayed = localStorage.getItem('checkmatex_last_played');
  const streak = parseInt(localStorage.getItem('checkmatex_streak') || '0');

  if (!lastPlayed) {
    // First time playing
    localStorage.setItem('checkmatex_last_played', today);
    localStorage.setItem('checkmatex_streak', '1');
    return;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();

  if (lastPlayed === today) {
    // Already played today — streak continues, no notification needed
    return;
  }

  if (lastPlayed === yesterdayStr) {
    // Played yesterday — streak continues, update streak
    const newStreak = streak + 1;
    localStorage.setItem('checkmatex_streak', String(newStreak));
    localStorage.setItem('checkmatex_last_played', today);

    // Celebrate milestone streaks
    if (newStreak % 5 === 0) {
      await sendNotification(
        username,
        email,
        `🔥 Streak Milestone! You have played ${newStreak} days in a row on CheckmateX! You are on fire, ${username}! Keep it up!`
      );
    }
  } else {
    // STREAK BROKEN — missed a day
    const oldStreak = streak;
    localStorage.setItem('checkmatex_streak', '1');
    localStorage.setItem('checkmatex_last_played', today);

    if (oldStreak > 1) {
      await sendNotification(
        username,
        email,
        `⚠️ Streak Alert! Your ${oldStreak}-day streak on CheckmateX was broken. But you are back now! Start a new streak today, ${username}!`
      );
    }
  }
};

// ================================
// SESSION SUMMARY SENDER
// Call this when player leaves or closes
// ================================

export const sendSessionSummary = async (username, email) => {
  const session = getSessionData();

  if (session.total === 0) return; // No games played, no email needed

  const winRate = session.total > 0
    ? Math.round((session.wins / session.total) * 100)
    : 0;

  let performance = '';
  if (winRate >= 70) performance = 'Excellent session! You dominated today!';
  else if (winRate >= 50) performance = 'Good session! You are improving!';
  else if (winRate >= 30) performance = 'Keep practicing! Every game makes you stronger!';
  else performance = 'Tough session, but champions never give up!';

  const message = 
    `Session Summary for ${username} on CheckmateX!\n\n` +
    `Total Games Played: ${session.total}\n` +
    `Wins: ${session.wins}\n` +
    `Losses: ${session.losses}\n` +
    `Draws: ${session.draws}\n` +
    `Win Rate: ${winRate}%\n\n` +
    `${performance}\n\n` +
    `See you next time on CheckmateX!`;

  await sendNotification(username, email, message);
  clearSession();
};

// ================================
// SETUP WINDOW CLOSE LISTENER
// Call this ONCE in App.jsx
// ================================

export const setupSessionListener = (username, email) => {
  // Remove old listener first to avoid duplicates
  window.removeEventListener('beforeunload', window._checkmatexUnloadHandler);

  window._checkmatexUnloadHandler = () => {
    const session = getSessionData();
    if (session.total > 0) {
      // Use sendBeacon for reliable delivery on page close
      const payload = JSON.stringify({
        username,
        email,
        message:
          `Session Summary for ${username}!\n` +
          `Games: ${session.total} | Wins: ${session.wins} | Losses: ${session.losses} | Draws: ${session.draws}\n` +
          `Win Rate: ${session.total > 0 ? Math.round((session.wins / session.total) * 100) : 0}%\n` +
          `Thanks for playing CheckmateX today!`,
        type: 'gmail',
      });
      navigator.sendBeacon(N8N_WEBHOOK, new Blob([payload], { type: 'application/json' }));
      clearSession();
    }
  };

  window.addEventListener('beforeunload', window._checkmatexUnloadHandler);
};