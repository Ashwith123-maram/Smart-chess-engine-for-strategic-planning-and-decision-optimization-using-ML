import { useState, useEffect } from 'react';
import { Chessboard } from 'react-chessboard';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, BookOpen, Globe, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const pieceDots = {
  pawn: ['e4', 'e5'],
  knight: ['c5', 'g5', 'd6', 'f6', 'c3', 'g3', 'd2', 'f2'],
  bishop: ['f5', 'g6', 'h7', 'f3', 'g2', 'h1', 'd5', 'c6', 'b7', 'a8', 'd3', 'c2', 'b1'],
  rook: ['a4', 'b4', 'c4', 'd4', 'f4', 'g4', 'h4', 'e1', 'e2', 'e3', 'e5', 'e6', 'e7', 'e8'],
  queen: ['a4', 'b4', 'c4', 'd4', 'f4', 'g4', 'h4', 'e1', 'e2', 'e3', 'e5', 'e6', 'e7', 'e8', 'f5', 'g6', 'h7', 'f3', 'g2', 'h1', 'd5', 'c6', 'b7', 'a8', 'd3', 'c2', 'b1'],
  king: ['d5', 'e5', 'f5', 'd4', 'f4', 'd3', 'e3', 'f3']
};

const translations = {
  en: {
    welcome: "Ready to master the pieces? Coach Anna will guide you interactively.",
    startBtn: "Start Interactive Tutorial",
    prevBtn: "Previous",
    nextBtn: "Next",
    playBtn: "Play Now",
    pieces: [
      { id: 'pawn', name: 'Pawn', fen: '8/8/8/8/8/4P3/8/8 w - - 0 1', text: "The Pawn moves forward one square, but captures diagonally. On its first move, it can push two squares.", voice: "The Pawn moves straight ahead, but captures diagonally." },
      { id: 'knight', name: 'Knight', fen: '8/8/8/8/4N3/8/8/8 w - - 0 1', text: "The Knight moves in an 'L' shape: two squares out, one square over. It's the only piece that can jump over others.", voice: "The Knight moves in an L shape and can jump over other pieces." },
      { id: 'bishop', name: 'Bishop', fen: '8/8/8/8/4B3/8/8/8 w - - 0 1', text: "The Bishop moves diagonally as far as it wants, staying on its starting color.", voice: "The Bishop controls long diagonals, staying on the same color." },
      { id: 'rook', name: 'Rook', fen: '8/8/8/8/4R3/8/8/8 w - - 0 1', text: "The Rook moves vertically or horizontally as far as it wants along open lines.", voice: "The Rook is a powerhouse, moving in straight lines." },
      { id: 'queen', name: 'Queen', fen: '8/8/8/8/4Q3/8/8/8 w - - 0 1', text: "The Queen is the most powerful piece. She moves diagonally and straight as far as she wants.", voice: "The Queen combines the power of the Rook and the Bishop." },
      { id: 'king', name: 'King', fen: '8/8/8/8/4K3/8/8/8 w - - 0 1', text: "The King moves exactly one square in any direction. If he falls, the game ends!", voice: "The King is vital. He moves one square in any direction." }
    ]
  },
  hi: {
    welcome: "क्या आप शतरंज मोहरों को मास्टर करने के लिए तैयार हैं? कोच अन्ना आपका मार्गदर्शन करेंगी।",
    startBtn: "ट्यूटोरियल शुरू करें",
    prevBtn: "पिछला",
    nextBtn: "अगला",
    playBtn: "अभी खेलें",
    pieces: [
      { id: 'pawn', name: 'प्यादा (Pawn)', fen: '8/8/8/8/8/4P3/8/8 w - - 0 1', text: "प्यादा सीधा चलता है, लेकिन तिरछा मारता है। अपनी पहली चाल में यह दो कदम चल सकता है।", voice: "प्यादा सीधा चलता है, लेकिन तिरछा मारता है।" },
      { id: 'knight', name: 'घोड़ा (Knight)', fen: '8/8/8/8/4N3/8/8/8 w - - 0 1', text: "घोड़ा 'L' आकार में ढाई कदम चलता है। यह एकमात्र मोहरा है जो অন্যদের के ऊपर से कूद सकता है।", voice: "घोड़ा एल आकार में चलता है और कूद सकता है।" },
      { id: 'bishop', name: 'ऊंट (Bishop)', fen: '8/8/8/8/4B3/8/8/8 w - - 0 1', text: "ऊंट तिरछा (diagonally) अपनी मर्जी से कितने भी कदम चल सकता है, हमेशा एक ही रंग पर।", voice: "ऊंट लंबी विकर्ण दिशाओं में चलता है।" },
      { id: 'rook', name: 'हाथी (Rook)', fen: '8/8/8/8/4R3/8/8/8 w - - 0 1', text: "हाथी सीधी रेखा में (आगे-पीछे, दाएं-बाएं) कितने भी कदम चल सकता है।", voice: "हाथी सीधी रेखा में चलता है और बहुत शक्तिशाली है।" },
      { id: 'queen', name: 'वजीर (Queen)', fen: '8/8/8/8/4Q3/8/8/8 w - - 0 1', text: "वजीर सबसे शक्तिशाली है! यह सीधी और तिरछी दोनों दिशाओं में जा सकता है।", voice: "वजीर हाथी और ऊंट दोनों की ताकत को जोड़ता है।" },
      { id: 'king', name: 'राजा (King)', fen: '8/8/8/8/4K3/8/8/8 w - - 0 1', text: "राजा किसी भी दिशा में सिर्फ एक कदम चल सकता है। अगर राजा को शहमात मिली, तो खेल खत्म!", voice: "राजा सबसे जरूरी है। वह हर दिशा में एक कदम चलता है।" }
    ]
  },
  te: {
    welcome: "చెస్ ముక్కలను నేర్చుకుందాం! కోచ్ అన్నా మీకు సహాయం చేస్తుంది.",
    startBtn: "ట్యుటోరియల్ ప్రారంభించండి",
    prevBtn: "గత",
    nextBtn: "తదుపరి",
    playBtn: "ఆడండి",
    pieces: [
      { id: 'pawn', name: 'బంటు (Pawn)', fen: '8/8/8/8/8/4P3/8/8 w - - 0 1', text: "బంటు నేరుగా ముందుకు వెళుతుంది, కానీ క్రాస్‌గా చంపుతుంది. మొదటి అడుగులో రెండు చతురస్రాలు వెళ్లవచ్చు.", voice: "బంటు ముందుకే వెళుతుంది" },
      { id: 'knight', name: 'గుర్రం (Knight)', fen: '8/8/8/8/4N3/8/8/8 w - - 0 1', text: "గుర్రం ఎల్ (L) ఆకారంలో రెండున్నర అడుగులు వేస్తుంది. ఇది ఇతర ముక్కల పైనుండి దూకగలదు.", voice: "గుర్రం ఎల్ ఆకారంలో దూకుతుంది" },
      { id: 'bishop', name: 'శకటం (Bishop)', fen: '8/8/8/8/4B3/8/8/8 w - - 0 1', text: "శకటం క్రాస్ (diagonal) గా నడుస్తుంది, ఎల్లప్పుడూ ఒకే రంగులో ఉంటుంది.", voice: "బొమ్మ క్రాస్ గా వెళుతుంది" },
      { id: 'rook', name: 'ఏనుగు (Rook)', fen: '8/8/8/8/4R3/8/8/8 w - - 0 1', text: "ఏనుగు నిలువుగా లేదా అడ్డంగా ఎన్ని చతురస్రాలైనా వెళ్ళగలదు.", voice: "ఏనుగు నిలువుగా లేదా అడ్డంగా వెళుతుంది" },
      { id: 'queen', name: 'మంత్రి (Queen)', fen: '8/8/8/8/4Q3/8/8/8 w - - 0 1', text: "మంత్రి అత్యంత శక్తివంతమైనది. ఏనుగు మరియు శకటం రెండు కదలికలను చేస్తుంది.", voice: "మంత్రి అత్యంత శక్తివంతమైనది" },
      { id: 'king', name: 'రాజు (King)', fen: '8/8/8/8/4K3/8/8/8 w - - 0 1', text: "రాజు ఏ దిశలోనైనా ఒక అడుగు మాత్రమే వేస్తాడు. రాజు పడిపోతే ఆట ముగుస్తుంది!", voice: "రాజు ఏ దిశలోనైనా ఒక అడుగు మాత్రమే వేస్తాడు" }
    ]
  }
};

export default function Learn() {
  const [step, setStep] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [lang, setLang] = useState('en');
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [optionSquares, setOptionSquares] = useState({});
  const navigate = useNavigate();

  const activeTranslation = translations[lang];
  const currentTuto = activeTranslation.pieces[step];

  useEffect(() => {
    const updateVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      const filtered = allVoices.filter(v => v.lang.startsWith(lang));
      setVoices(filtered.length > 0 ? filtered : allVoices.filter(v => v.lang.startsWith('en')));
    };
    updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
  }, [lang]);
  
  useEffect(() => {
    // Show static highlight dots independent of chess.js validation
    if (hasStarted) {
      const validSquares = pieceDots[currentTuto.id] || [];
      const newSquares = {};
      validSquares.forEach(sq => {
        newSquares[sq] = {
           background: 'radial-gradient(circle, rgba(129, 182, 76, 0.4) 30%, transparent 35%)',
           borderRadius: '50%'
        };
      });
      setOptionSquares(newSquares);
    }
  }, [currentTuto.id, hasStarted]);

  const playAudio = (text, languageCode) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    const availableVoices = window.speechSynthesis.getVoices();
    let selectedVoice;
    if (selectedVoiceURI) {
       selectedVoice = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
    }
    if (!selectedVoice) {
       selectedVoice = availableVoices.find(v => v.lang.startsWith(languageCode) && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('google')));
    }
    if (!selectedVoice) selectedVoice = availableVoices.find(v => v.lang.startsWith(languageCode));
    if (!selectedVoice) selectedVoice = availableVoices.find(v => v.lang.startsWith('en'));
    
    if (selectedVoice) utterance.voice = selectedVoice;
    
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    if (step < activeTranslation.pieces.length - 1) {
      setStep(step + 1);
      playAudio(activeTranslation.pieces[step + 1].voice, lang);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
      playAudio(activeTranslation.pieces[step - 1].voice, lang);
    }
  };

  const startTutorial = () => {
    setHasStarted(true);
    playAudio(activeTranslation.pieces[step].voice, lang);
  };

  return (
    <div style={{width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '2rem', display: 'flex', gap: '32px'}}>
      
      <div style={{flex: 1, backgroundColor: 'var(--bg-panel)', padding: '32px', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column'}}>
         
         <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px'}}>
           <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
              <BookOpen size={36} color="var(--accent-green)" />
              <h1 className="title-glow" style={{margin: 0, fontSize: '2.5rem', whiteSpace: 'nowrap'}}>Chess Fundamentals</h1>
           </div>
           
           <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap', minWidth: 'min-content'}}>
             <div style={{display: 'flex', alignItems: 'center', gap: '8px', background: '#302e2b', padding: '6px 12px', borderRadius: '8px', flex: 1}}>
               <Mic size={18} color="var(--text-light)"/>
               <select 
                 value={selectedVoiceURI} 
                 onChange={(e) => setSelectedVoiceURI(e.target.value)} 
                 style={{background: 'transparent', color: 'white', border: 'none', outline: 'none', cursor: 'pointer', width: '160px', textOverflow: 'ellipsis'}}
                 title="Select Voice Agent"
               >
                 <option value="" style={{ background: '#302e2b', color: 'white' }}>Auto Voice</option>
                 {voices.map(v => <option key={v.voiceURI} value={v.voiceURI} style={{ background: '#302e2b', color: 'white' }}>{v.name}</option>)}
               </select>
             </div>
             
             <div style={{display: 'flex', alignItems: 'center', gap: '8px', background: '#302e2b', padding: '6px 12px', borderRadius: '8px'}}>
               <Globe size={18} color="var(--text-light)"/>
               <select 
                 value={lang} 
                 onChange={(e) => { setLang(e.target.value); setSelectedVoiceURI(''); }} 
                 style={{background: 'transparent', color: 'white', border: 'none', outline: 'none', cursor: 'pointer', fontWeight: 'bold'}}
               >
                  <option value="en" style={{ background: '#302e2b', color: 'white' }}>English</option>
                  <option value="hi" style={{ background: '#302e2b', color: 'white' }}>हिंदी (Hindi)</option>
                  <option value="te" style={{ background: '#302e2b', color: 'white' }}>తెలుగు (Telugu)</option>
               </select>
             </div>
           </div>
         </div>
         
         {!hasStarted ? (
           <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start'}}>
             <p style={{color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.6, marginBottom: '32px'}}>
               {activeTranslation.welcome}
             </p>
             <button onClick={startTutorial} style={{display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', padding: '14px 28px', backgroundColor: '#e2e8f0', color: '#0f172a', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(255,255,255,0.1)'}}>
                <Play size={20}/> {activeTranslation.startBtn}
             </button>
           </div>
         ) : (
           <motion.div key={step + lang} initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}} style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
             <h2 style={{fontSize: '2.5rem', color: 'white', marginBottom: '16px'}}>{currentTuto.name}</h2>
             <p style={{fontSize: '1.2rem', color: 'var(--text-light)', lineHeight: 1.6, flex: 1}}>{currentTuto.text}</p>
             
             <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '32px'}}>
               <button onClick={handlePrev} disabled={step === 0} style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#334155', color: 'white', opacity: step === 0 ? 0.3 : 1, cursor: step === 0 ? 'default' : 'pointer', fontWeight: 600}}>
                 <ArrowLeft size={18}/> {activeTranslation.prevBtn}
               </button>
               {step === activeTranslation.pieces.length - 1 ? (
                 <button onClick={() => navigate('/play')} style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '6px', border: 'none', background: '#eab308', color: 'white', cursor: 'pointer', fontWeight: 600, boxShadow: '0 4px 15px rgba(234, 179, 8, 0.4)'}}>
                    {activeTranslation.playBtn} <Play size={18}/>
                 </button>
               ) : (
                 <button onClick={handleNext} style={{display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#e2e8f0', color: '#0f172a', cursor: 'pointer', fontWeight: 600}}>
                    {activeTranslation.nextBtn} <ArrowRight size={18}/>
                 </button>
               )}
             </div>
           </motion.div>
         )}
      </div>

      <div style={{width: '450px', padding: '16px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{width: '100%', aspectRatio: '1/1', position: 'relative'}}>
          <Chessboard 
            position={currentTuto.fen} 
            arePiecesDraggable={true}
            customSquareStyles={optionSquares}
            customDarkSquareStyle={{ backgroundColor: 'var(--board-dark)' }}
            customLightSquareStyle={{ backgroundColor: 'var(--board-light)' }}
          />
        </div>
      </div>
    </div>
  );
}
