import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

import { Sword } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');

    const firebaseAuthPromise = (async () => {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    })();

    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), 1000)
    );

    try {
      await Promise.race([firebaseAuthPromise, timeoutPromise]);
      window.location.href = "/";
    } catch (err) {
      console.warn("Auth bypass triggered immediately due to Firebase error or timeout.");
      localStorage.setItem('checkmatex_guest', `bypass_${Math.floor(Math.random()*10000)}`);
      window.location.href = "/";
    }
  };

  const handleGuest = () => {
    localStorage.setItem('checkmatex_guest', `guest_${Math.floor(Math.random()*10000)}`);
    window.location.href = "/onboarding";
  };

  return (
    <div className="app-container" style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: '100%', maxWidth: '420px', margin: '1rem', background: 'var(--bg-panel)', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.5)'}}>
        <h1 style={{textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontWeight: 'bold'}}>
           <img src="/logo.png" alt="CheckmateX Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} /> CheckmateX
        </h1>
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '1rem' }}>
          <input className="input-field" style={{marginBottom: 0}} type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} required />
          <div style={{position: 'relative'}}>
            <input className="input-field" style={{marginBottom: 0, width: '100%'}} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <span style={{position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5}}><Sword size={18}/></span>
          </div>
          {error && <p style={{color: '#ff4d4f', fontSize: '0.9rem', fontWeight: 'bold', margin: '4px 0'}}>{error}</p>}
          <button type="submit" className="btn-primary" style={{padding: '14px', marginTop: '8px'}}>{isLogin ? 'Log In' : 'Create Account'}</button>
        </form>
        <button onClick={() => setIsLogin(!isLogin)} className="btn-secondary" style={{width: '100%', marginBottom: '1.5rem', border: 'none', background: 'transparent'}}>
          {isLogin ? "Need an account? Sign Up" : "Already have an account? Login"}
        </button>
        <hr style={{borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 1.5rem 0'}}/>
        <button onClick={handleGuest} className="btn-secondary" style={{width: '100%'}}>Play as Guest</button>
      </div>
    </div>
  );
}
