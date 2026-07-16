import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Home, Bot, Globe, Settings, User, Sword, Puzzle, GraduationCap, Grip, Diamond, Search, MessageSquare, Bell } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useState, useEffect } from 'react';
import CoachModal from '../components/CoachModal';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Player');
  const [showCoachModal, setShowCoachModal] = useState(false);
  
  useEffect(() => {
    const isGuest = localStorage.getItem('checkmatex_guest');
    if (isGuest) {
      setUserName('ashwiyh'); // Mimicking the exact screenshot profile for immersion
    } else if (auth.currentUser) {
      setUserName(auth.currentUser.displayName || auth.currentUser.email.split('@')[0]);
    }
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem('checkmatex_guest');
    await signOut(auth);
  };

  return (
    <div className="app-container">
      
      {/* Sidebar Navigation exactly like the reference */}
      <div className="sidebar">
        
        {/* Chess.com Style Green Knight Logo */}
        <div className="sidebar-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src="/logo.png" alt="CheckmateX Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <span className="sidebar-brand-text">CheckmateX</span>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          <NavLink to="/play" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Globe size={22}/> Play
          </NavLink>
          
          <NavLink to="/learn" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <GraduationCap size={22}/> Learn
          </NavLink>
          
          <NavLink to="/settings" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Settings size={22}/> Settings
          </NavLink>
        </nav>
        
        {/* Profile / Bottom Section */}
        <div className="sidebar-bottom">
           
           <div className="sidebar-user">
              <img src="/magnus_profile.png" alt="User" className="user-avatar-small" style={{filter: 'grayscale(100%) brightness(0.7)'}} />
              <span>{userName}</span>
           </div>

           <div className="sidebar-icons-row">
              <LogOut size={18} onClick={handleLogout} style={{cursor: 'pointer', color: '#ff6b6b'}} title="Logout - Click to sign out" />
              <MessageSquare size={18} />
              <Bell size={18} />
              <Settings size={18} />
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content" style={{padding: '0', backgroundColor: 'var(--bg-main)'}}>
        <Outlet />
      </div>

      {showCoachModal && <CoachModal onClose={() => setShowCoachModal(false)} />}
    </div>
  );
}
