import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Shield, Zap, Trophy } from 'lucide-react';

const coachesData = [
  { id: 'Anna', name: 'Anna', img: '/anna_profile.png', text: 'Hello from Sweden! Want to learn from one of the most popular chess YouTubers?' },
  { id: 'Levy', name: 'Levy', img: '/levy_profile.png', text: "I'm the internet's chess teacher. Get ready for some wild tactics!" },
  { id: 'Magnus', name: 'Magnus', img: '/magnus_profile.png', text: "I am the world champion. Let's see if you can keep up with my positional understanding." },
  { id: 'Hikaru', name: 'Hikaru', img: '/hikaru_profile.png', text: "Let's play some fast, aggressive chess. Chat, are we ready?" },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [selectedCoach, setSelectedCoach] = useState(coachesData[0]);
  const navigate = useNavigate();

  const handleComplete = () => {
    localStorage.setItem('checkmatex_onboarded', 'true');
    navigate('/');
  };

  const setTheme = (theme) => {
    localStorage.setItem('checkmatex_theme', theme);
    handleComplete();
  };

  return (
    <div className="app-container" style={{justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden'}}>
      <div style={{ position: 'absolute', top: '10%', left: '10%', width: '300px', height: '300px', background: 'var(--accent-pink)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.3 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', background: 'var(--accent-blue)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.3 }}></div>

      <div style={{ background: 'var(--bg-panel)', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)', maxWidth: '700px', width: '90%', textAlign: 'center', zIndex: 10, position: 'relative', animation: 'fadeIn 0.5s ease' }}>
        
        {/* Progress Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '2rem' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ 
              height: '6px', 
              width: '40px', 
              borderRadius: '3px', 
              background: step >= i ? 'var(--accent-blue)' : 'rgba(255,255,255,0.2)',
              transition: 'background 0.3s ease'
             }} />
          ))}
        </div>

        {step === 1 && (
          <div style={{ animation: 'slideUp 0.4s ease' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>Welcome to CheckmateX</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>Let's tailor the experience to your skill level.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              <button className="selection-card" onClick={() => setStep(2)}>
                <User size={32} color="var(--accent-blue)" style={{ marginBottom: '1rem' }} />
                <h3>Beginner</h3>
                <p>I am just learning how the pieces move.</p>
              </button>
              
              <button className="selection-card" onClick={() => setStep(2)}>
                <Shield size={32} color="#f7b733" style={{ marginBottom: '1rem' }} />
                <h3>Intermediate</h3>
                <p>I know the rules and basic tactics.</p>
              </button>

              <button className="selection-card" onClick={() => setStep(2)}>
                <Zap size={32} color="var(--accent-pink)" style={{ marginBottom: '1rem' }} />
                <h3>Advanced</h3>
                <p>I understand positional play and openings.</p>
              </button>

              <button className="selection-card" onClick={() => setStep(2)}>
                <Trophy size={32} color="#a18cd1" style={{ marginBottom: '1rem' }} />
                <h3>Master</h3>
                <p>I am an experienced tournament player.</p>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ animation: 'slideUp 0.4s ease', maxWidth: '500px', margin: '0 auto', background: '#262421', borderRadius: '12px', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', color: 'white', textAlign: 'center', fontWeight: 'bold' }}>Choose Your Coach</h2>
            
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '2rem' }}>
               <img src={selectedCoach.img} alt={selectedCoach.name} style={{ width: '80px', height: '80px', borderRadius: '4px', objectFit: 'cover' }} />
               <div style={{ background: 'white', color: '#262421', padding: '16px 20px', borderRadius: '8px', fontSize: '1rem', fontWeight: 500, position: 'relative', flex: 1, textAlign: 'left', minHeight: '80px', display: 'flex', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                 <div style={{ position: 'absolute', left: '-10px', top: '25px', width: '0', height: '0', borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderRight: '10px solid white' }}></div>
                 {selectedCoach.text}
               </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '2rem' }}>
              {coachesData.map(coach => (
                <div key={coach.id} onClick={() => setSelectedCoach(coach)} style={{ 
                    cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                    opacity: selectedCoach.id === coach.id ? 1 : 0.6,
                    transition: 'all 0.2s ease'
                 }}>
                   <div style={{
                      width: '100%', aspectRatio: '1/1', borderRadius: '8px',
                      backgroundImage: `url(${coach.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                      border: selectedCoach.id === coach.id ? '4px solid var(--accent-green)' : '4px solid transparent',
                      boxSizing: 'border-box'
                   }}></div>
                   <div style={{ color: selectedCoach.id === coach.id ? 'var(--accent-green)' : 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold' }}>
                      {coach.name}
                   </div>
                </div>
              ))}
            </div>

            <button className="btn-primary" onClick={() => { localStorage.setItem('checkmatex_coach', selectedCoach.id); setStep(3); }} style={{ width: '100%', fontSize: '1.2rem', padding: '16px', borderRadius: '8px', background: 'var(--accent-green)' }}>
              Choose Coach
            </button>
          </div>
        )}

        {step === 3 && (
          <div style={{ animation: 'slideUp 0.4s ease' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>Select Board Theme</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>How do you want your battlefield to look?</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', padding: '0 1rem' }}>
              <button className="theme-card" onClick={() => setTheme('green')}>
                <div className="theme-preview" style={{ background: 'linear-gradient(45deg, #779556 50%, #ebecd0 50%)' }}></div>
                <h3>Classic Green</h3>
              </button>

              <button className="theme-card" onClick={() => setTheme('blue')}>
                <div className="theme-preview" style={{ background: 'linear-gradient(45deg, #8ca2ad 50%, #dee3e6 50%)' }}></div>
                <h3>Ocean Blue</h3>
              </button>
              
              <button className="theme-card" onClick={() => setTheme('neon')}>
                <div className="theme-preview" style={{ background: 'linear-gradient(45deg, #111 50%, var(--accent-pink) 50%)' }}></div>
                <h3>Neon Cyber</h3>
              </button>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .selection-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 1.5rem;
          color: white;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .selection-card:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-5px);
          border-color: var(--accent-blue);
          box-shadow: 0 10px 30px -10px rgba(0, 210, 255, 0.3);
        }
        .selection-card p {
          color: var(--text-muted);
          margin-top: 0.5rem;
          font-size: 0.95rem;
          line-height: 1.4;
        }
        .theme-card {
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .theme-card:hover {
          transform: translateY(-5px) scale(1.02);
        }
        .theme-card:hover .theme-preview {
          box-shadow: 0 10px 25px rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.5);
        }
        .theme-preview {
          width: 100%;
          border-radius: 12px;
          aspect-ratio: 1;
          margin-bottom: 1rem;
          border: 2px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}
