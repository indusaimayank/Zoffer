import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = [
  'Hello',
  'नमस्ते',
  'مرحبا',
  'Bonjour',
  'Ciao',
  'Olà',
  'Guten tag',
  'Hallo'
];

export default function Loader() {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const updateDimension = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    updateDimension();
    window.addEventListener('resize', updateDimension);

    return () => window.removeEventListener('resize', updateDimension);
  }, []);

  useEffect(() => {
    if (index === words.length - 1) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 200);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(
      () => {
        setIndex(index + 1);
      },
      index === 0 ? 250 : 120
    );

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ 
            y: '-100%',
            transition: { 
              duration: 0.5, 
              ease: [0.76, 0, 0.24, 1],
              delay: 0.1 
            }
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'var(--loader-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {dimension.width > 0 && (
            <svg 
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '300px',
                pointerEvents: 'none',
              }}
              viewBox={`0 0 ${dimension.width} 300`}
              preserveAspectRatio="none"
            >
              <motion.path
                d={`M0,300 Q${dimension.width / 2},100 ${dimension.width},300 L${dimension.width},300 L0,300 Z`}
                fill="var(--loader-bg)"
                initial={{ y: 0 }}
                exit={{ 
                  y: 0,
                  transition: { 
                    duration: 0.5, 
                    ease: [0.76, 0, 0.24, 1]
                  }
                }}
              />
            </svg>
          )}
          
          <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  transition: { 
                    duration: index === 0 ? 0.2 : 0.1,
                    delay: index === 0 ? 0.05 : 0,
                  }
                }}
                exit={{ 
                  opacity: 0,
                  transition: { 
                    duration: 0.1,
                  }
                }}
                style={{
                  color: 'var(--loader-text)',
                  fontSize: 'clamp(42px, 6vw, 64px)',
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {words[index]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
