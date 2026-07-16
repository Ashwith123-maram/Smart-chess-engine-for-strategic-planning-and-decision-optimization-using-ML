import { motion } from 'framer-motion';

export default function SplashScreen() {
  return (
    <div
      style={{
        height: '100vh',
        width: '100%',
        background: '#0f1117',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
      }}
    >
      <motion.img
        src="/logo.png"
        alt="CheckmateX"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          width: '320px',
          maxWidth: '80%'
        }}
      />

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          color: '#facc15',
          letterSpacing: '4px',
          marginTop: '10px'
        }}
      >
        AI CHESS PLATFORM
      </motion.h2>
    </div>
  );
}