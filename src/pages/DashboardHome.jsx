import { Trophy, Sparkles, Flame, History, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const generatePlayers = () => {
  const base = [
    { rank: 1, name: 'GM Magnus', rating: 2882, title: 'GM', country: '🇳🇴', score: '32 W / 4 L' },
    { rank: 2, name: 'GM Hikaru', rating: 2821, title: 'GM', country: '🇺🇸', score: '45 W / 8 L' },
    { rank: 3, name: 'GM Levy', rating: 2605, title: 'IM', country: '🇺🇸', score: '28 W / 10 L' },
    { rank: 4, name: 'AnnaC', rating: 2450, title: 'WGM', country: '🇸🇪', score: '22 W / 12 L' },
    { rank: 5, name: 'GarryK', rating: 2812, title: 'GM', country: '🇷🇺', score: '15 W / 2 L' }
  ];
  const countries = ['🇮🇳','🇺🇸','🇪🇸','🇫🇷','🇬🇧','🇩🇪','🇨🇦','🇦🇺','🇧🇷','🇯🇵'];
  const titles = ['GM', 'IM', 'WGM', 'WIM', 'FM', 'CM', ''];
  const names = ['Alex', 'Sam', 'Charlie', 'Raj', 'Vikram', 'Nina', 'Maria', 'John', 'Sarah', 'Chen', 'Li', 'Ken', 'Aisha', 'Omar'];
  
  for(let i = 6; i <= 99; i++) {
     base.push({
        rank: i,
        name: names[Math.floor(Math.random()*names.length)] + Math.floor(Math.random()*99),
        rating: 2400 - Math.floor(Math.random()*600),
        title: titles[Math.floor(Math.random()*titles.length)],
        country: countries[Math.floor(Math.random()*countries.length)],
        score: `${Math.floor(Math.random()*50)} W / ${Math.floor(Math.random()*30)} L`
     });
  }
  base.push({ rank: 100, name: 'You (ashwiyh)', rating: 1200, title: 'Novice', country: '🇮🇳', score: '5 W / 0 L', isUser: true });
  return base;
};

const topPlayers = generatePlayers();

export default function DashboardHome() {
  const [gameHistory, setGameHistory] = useState([]);
  
  useEffect(() => {
    const hist = JSON.parse(localStorage.getItem('checkmatex_game_history') || '[]');
    setGameHistory(hist);
  }, []);

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const calcStreak = () => {
     const streak = [false, false, false, false, false, false, false];
     gameHistory.forEach(game => {
         const d = new Date(game.date);
         if (!isNaN(d.valueOf())) {
             streak[d.getDay()] = true;
         }
     });
     return streak;
  };
  const activeStreakDays = calcStreak();

  return (
    <div style={{width: '100%', maxWidth: '800px', margin: '0 auto', paddingTop: '1rem'}}>
      
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
         <Link to="/premium" style={{display: 'block', textDecoration: 'none', marginBottom: '2rem'}}>
            <div style={{
               background: 'linear-gradient(135deg, #1e2029 0%, #2a2e38 100%)',
               border: '1px solid rgba(255,255,255,0.1)',
               borderRadius: '12px',
               padding: '24px',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'space-between',
               boxShadow: '0 10px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
            }}>
               <div>
                  <h2 style={{margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.4rem'}}>
                     <Sparkles size={24} color="#81b64c" /> 
                     CheckmateX Premium 3D
                  </h2>
                  <p style={{color: '#a0aebf', margin: '8px 0 0 0', fontSize: '0.95rem'}}>
                     Experience Apple-like glassmorphism, 3D floating board, and our live AI Chess Coach.
                  </p>
               </div>
               <div style={{
                  background: 'rgba(129, 182, 76, 0.2)',
                  color: '#81b64c',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontWeight: 600,
                  fontSize: '0.9rem'
               }}>
                  Try Now
               </div>
            </div>
         </Link>
      </motion.div>

      {/* Streak component exactly like the reference */}
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="glass-card" style={{padding: '1.5rem', backgroundColor: 'var(--bg-panel)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '20px', borderRadius: '12px'}}>
         <Flame size={48} color="#454341" style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'}} />
         <div>
            <h2 style={{margin: '0 0 8px 0', fontSize: '1.4rem', color: 'white', fontWeight: 700}}>Start Your Streak</h2>
            <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
               {daysOfWeek.map((day, idx) => (
                  <div key={idx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px'}}>
                     <span style={{fontSize: '0.8rem', color: '#8b8987', fontWeight: 700}}>{day}</span>
                     <div style={{
                        width: '32px', height: '32px', border: activeStreakDays[idx] ? '2px solid #ed8936' : '2px solid #4a4846',
                        borderRadius: '4px', backgroundColor: activeStreakDays[idx] ? 'rgba(237, 137, 54, 0.2)' : 'transparent',
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                     }}>
                        {activeStreakDays[idx] && <div style={{width: '16px', height: '16px', backgroundColor: '#ed8936', borderRadius: '2px'}}></div>}
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </motion.div>

      {/* Game History Section */}
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.1}} className="glass-card" style={{backgroundColor: 'var(--bg-panel)', marginBottom: '2rem', borderRadius: '12px', overflow: 'hidden'}}>
        <div style={{padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
           <h2 style={{margin: 0, fontSize: '1.3rem', color: 'white', fontWeight: 700}}>Game History</h2>
        </div>
        
        <div style={{display: 'flex', color: '#8b8987', fontSize: '0.85rem', fontWeight: 700, padding: '12px 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
           <div style={{flex: 1}}>Players</div>
           <div style={{width: '80px', textAlign: 'center'}}>Result</div>
           <div style={{width: '100px', textAlign: 'center'}}>Accuracy</div>
           <div style={{width: '60px', textAlign: 'center'}}>Moves</div>
           <div style={{width: '100px', textAlign: 'right'}}>Date</div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column'}}>
           {gameHistory.length === 0 ? (
              <div style={{padding: '2rem', textAlign: 'center', color: 'var(--text-muted)'}}>No games played yet.</div>
           ) : (
              gameHistory.map((game, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', padding: '12px 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.1)'}}>
                   <div style={{display: 'flex', flexDirection: 'column', gap: '4px', width: '70px', color: '#8b8987'}}>
                      <Clock size={18} color="#81b64c" />
                      <span style={{fontSize: '0.8rem'}}>10 min</span>
                   </div>
                   
                   <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '4px'}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 600, color: 'white'}}>
                         <div style={{width: '10px', height: '10px', backgroundColor: 'white', borderRadius: '2px'}}></div>
                         {game.players[0].name} <span style={{color: '#8b8987', fontSize: '0.8rem'}}>({game.players[0].rating}) {game.players[0].country}</span>
                      </div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', fontWeight: 600, color: 'white'}}>
                         <div style={{width: '10px', height: '10px', backgroundColor: '#3b3b3b', border: '1px solid #666', borderRadius: '2px'}}></div>
                         {game.players[1].name} <span style={{color: '#8b8987', fontSize: '0.8rem'}}>({game.players[1].rating}) {game.players[1].country}</span>
                      </div>
                   </div>

                   <div style={{width: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 700}}>
                      <div style={{display: 'flex', flexDirection: 'column', fontSize: '0.85rem', color: '#8b8987'}}>
                         <span>{game.result.split('-')[0] || game.result.charAt(0)}</span>
                         <span>{game.result.split('-')[1] || game.result.charAt(game.result.length-1)}</span>
                      </div>
                      <div style={{width: '12px', height: '4px', backgroundColor: game.resultNum === 1 ? '#81b64c' : game.resultNum === 0 ? '#ff4b4b' : '#a0aebf', borderRadius: '2px'}}></div>
                   </div>

                   <div style={{width: '100px', display: 'flex', justifyContent: 'center'}}>
                      <button style={{background: '#3c3a38', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', boxShadow: '0 2px 0 rgba(0,0,0,0.3)'}}>Review</button>
                   </div>

                   <div style={{width: '60px', textAlign: 'center', color: '#c3c2c1', fontSize: '0.9rem'}}>{game.moves}</div>
                   <div style={{width: '100px', textAlign: 'right', color: '#c3c2c1', fontSize: '0.9rem'}}>{game.date}</div>
                </div>
              ))
           )}
           {gameHistory.length > 0 && (
             <div style={{padding: '1rem', textAlign: 'center', cursor: 'pointer', color: '#c3c2c1', fontSize: '0.9rem', fontWeight: 700, backgroundColor: 'rgba(0,0,0,0.2)'}}>
                View All Games {'>'}
             </div>
           )}
        </div>
      </motion.div>

      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.2}} className="glass-card" style={{padding: '2rem', backgroundColor: 'var(--bg-panel)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem'}}>
           <Trophy size={32} color="#facc15" />
           <h1 className="title-glow" style={{margin: 0}}>Global Leaderboard</h1>
        </div>
        <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Compete against the absolute best chess minds on CheckmateX.</p>

        <div style={{display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '600px', overflowY: 'auto', paddingRight: '8px'}}>
           {topPlayers.map((p, i) => (
             <motion.div 
               initial={{opacity: 0, x: -10}} animate={{opacity: 1, x: 0}} transition={{delay: Math.min(i, 20) * 0.05}}
               key={p.rank} 
               style={{
                 display: 'flex', alignItems: 'center', padding: '16px', 
                 backgroundColor: p.isUser ? 'rgba(129, 182, 76, 0.15)' : 'rgba(0,0,0,0.2)', 
                 border: p.isUser ? '1px solid var(--accent-green)' : '1px solid transparent',
                 borderRadius: '8px'
               }}
             >
                <div style={{width: '40px', fontWeight: 'bold', color: i < 3 ? '#facc15' : 'var(--text-muted)'}}>#{p.rank}</div>
                <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: '12px'}}>
                  <span style={{fontSize: '1.2rem'}}>{p.country}</span>
                  <span style={{fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: p.isUser ? 'var(--accent-green)' : 'white'}}>
                     {p.title && <span style={{background: '#b12424', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', color: 'white'}}>{p.title}</span>}
                     {p.name}
                  </span>
                </div>
                <div style={{width: '100px', textAlign: 'right', fontWeight: 700}}>{p.rating} ELO</div>
                <div style={{width: '100px', textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.9rem'}}>{p.score}</div>
             </motion.div>
           ))}
        </div>
      </motion.div>
    </div>
  );
}
