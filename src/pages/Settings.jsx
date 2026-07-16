import { useState } from 'react';
import { Volume2, Monitor, Zap, Bell, CheckSquare, Square } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Settings() {
  const [settings, setSettings] = useState({
    masterVolume: 80,
    sfx: true,
    voiceCoach: true,
    theme: localStorage.getItem('checkmatex_theme') || 'Black & White (Monochrome)',
    animations: true,
    moveHighlights: true,
    notifications: true,
  });

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setSettings({...settings, theme: newTheme});
    localStorage.setItem('checkmatex_theme', newTheme);
    window.dispatchEvent(new Event('themeChange'));
  };

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const Toggle = ({ active }) => (
    <div style={{ color: active ? 'var(--accent-green)' : '#666', cursor: 'pointer' }}>
      {active ? <CheckSquare size={24} /> : <Square size={24} />}
    </div>
  );

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="title-glow" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Settings</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>Customize your CheckmateX experience.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#fff' }}>
              <Volume2 size={20} /> Audio & Voice
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: 'var(--text-light)' }}>Master Volume</span>
              <input type="range" min="0" max="100" value={settings.masterVolume} onChange={(e) => setSettings({...settings, masterVolume: e.target.value})} style={{ width: '200px' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }} onClick={() => toggleSetting('sfx')}>
              <span style={{ color: 'var(--text-light)' }}>Sound Effects (Piece Drops, Checks)</span>
              <Toggle active={settings.sfx} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => toggleSetting('voiceCoach')}>
              <span style={{ color: 'var(--text-light)' }}>AI Coach Voice Guidance</span>
              <Toggle active={settings.voiceCoach} />
            </div>
          </div>

          <div className="glass-panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#fff' }}>
              <Monitor size={20} /> Display & Theme
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: 'var(--text-light)' }}>Board Theme</span>
              <select value={settings.theme} onChange={handleThemeChange} style={{ background: '#222', color: '#fff', padding: '8px', border: '1px solid #444', borderRadius: '4px' }}>
                <option value="Black & White (Monochrome)" style={{ background: '#222', color: '#fff' }}>Black & White (Monochrome)</option>
                <option value="Premium Isometric Beige" style={{ background: '#222', color: '#fff' }}>Premium Isometric Beige</option>
                <option value="Classic Wood" style={{ background: '#222', color: '#fff' }}>Classic Wood</option>
                <option value="green" style={{ background: '#222', color: '#fff' }}>Classic Green</option>
                <option value="blue" style={{ background: '#222', color: '#fff' }}>Ocean Blue</option>
                <option value="neon" style={{ background: '#222', color: '#fff' }}>Neon Cyber</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }} onClick={() => toggleSetting('moveHighlights')}>
              <span style={{ color: 'var(--text-light)' }}>Show Move Highlights & Danger</span>
              <Toggle active={settings.moveHighlights} />
            </div>
          </div>

          <div className="glass-panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#fff' }}>
              <Zap size={20} /> Performance & Misc
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }} onClick={() => toggleSetting('animations')}>
              <span style={{ color: 'var(--text-light)' }}>Smooth Animations</span>
              <Toggle active={settings.animations} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => toggleSetting('notifications')}>
               <span style={{ color: 'var(--text-light)' }}>Enable Match Invites Notifications</span>
               <Toggle active={settings.notifications} />
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
