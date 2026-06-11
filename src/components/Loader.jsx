import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const PLANE_URL =
  'https://res.cloudinary.com/dsftahbrn/image/upload/q_auto/f_auto/v1781155472/Gemini_Generated_Image_1qwibh1qwibh1qwi-Photoroom_aju4sb.png';

export default function Loader({ onComplete }) {
  const [phase, setPhase] = useState('fly'); // 'fly' | 'fade'
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1.4;
      });
    }, 28);

    // After plane flies across, fade out
    const flyTimer = setTimeout(() => setPhase('fade'), 2200);
    const doneTimer = setTimeout(() => onComplete?.(), 2900);

    return () => {
      clearInterval(interval);
      clearTimeout(flyTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'fade' ? 0 : 1 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'linear-gradient(135deg, #060e1e 0%, #0a1628 50%, #0d1f3c 100%)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Stars */}
          {[...Array(60)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                borderRadius: '50%',
                background: 'white',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 80}%`,
                opacity: Math.random() * 0.7 + 0.1,
              }}
              animate={{ opacity: [0.1, 0.8, 0.1] }}
              transition={{ duration: Math.random() * 3 + 1.5, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}

          {/* Contrail line */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.0, ease: 'easeIn', delay: 0.1 }}
            style={{
              position: 'absolute',
              top: '42%',
              left: 0,
              width: '100%',
              height: 2,
              background: 'linear-gradient(90deg, transparent 0%, rgba(200,146,42,0.15) 30%, rgba(200,146,42,0.5) 70%, transparent 100%)',
              filter: 'blur(1px)',
            }}
          />
          {/* Second softer contrail */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.0, ease: 'easeIn', delay: 0.15 }}
            style={{
              position: 'absolute',
              top: 'calc(42% + 4px)',
              left: 0,
              width: '100%',
              height: 1,
              background: 'linear-gradient(90deg, transparent 0%, rgba(200,146,42,0.08) 40%, rgba(200,146,42,0.25) 70%, transparent 100%)',
              filter: 'blur(2px)',
            }}
          />

          {/* Plane */}
          <motion.div
            initial={{ x: '-15vw', y: '0%' }}
            animate={{ x: '110vw', y: '-2vh' }}
            transition={{ duration: 2.2, ease: [0.2, 0.6, 0.8, 1.0] }}
            style={{
              position: 'absolute',
              top: 'calc(42% - 36px)',
              left: 0,
              width: 120,
              height: 72,
              zIndex: 10,
              filter: 'drop-shadow(0 0 18px rgba(200,146,42,0.6)) drop-shadow(0 0 6px rgba(255,255,255,0.3))',
            }}
          >
            <img
              src={PLANE_URL}
              alt="plane"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </motion.div>

          {/* Logo & tagline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{ textAlign: 'center', zIndex: 5, marginTop: 80 }}
          >
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              letterSpacing: '0.12em',
              color: '#fff',
              lineHeight: 1,
            }}>
              ZM <span style={{ color: '#c8922a' }}>SHIPPING</span>
            </div>
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 'clamp(0.8rem, 2vw, 1.1rem)',
              letterSpacing: '0.4em',
              color: 'rgba(200,146,42,0.8)',
              marginTop: 6,
              textTransform: 'uppercase',
            }}>
              &amp; Logistics LLC
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              position: 'absolute',
              bottom: 60,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 220,
              zIndex: 5,
              textAlign: 'center',
            }}
          >
            <div style={{
              width: '100%',
              height: 2,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 2,
              overflow: 'hidden',
              marginBottom: 10,
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #c8922a, #e8a830)',
                  borderRadius: 2,
                  width: `${progress}%`,
                }}
              />
            </div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              color: 'rgba(255,255,255,0.35)',
              textTransform: 'uppercase',
            }}>
              Loading
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
