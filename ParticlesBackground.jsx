import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function ParticlesBackground() {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${(i * 4.3 + (i % 5) * 7) % 100}%`,
      top: `${(i * 7.1 + (i % 3) * 11) % 100}%`,
      size: 3 + (i % 4) * 2,
      duration: 5 + (i % 6) * 1.4,
      delay: (i % 5) * 0.6,
      color:
        i % 3 === 0
          ? 'rgba(251, 191, 36, 0.55)'
          : i % 3 === 1
          ? 'rgba(34, 211, 238, 0.5)'
          : 'rgba(192, 132, 252, 0.5)',
    }));
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '999px',
            background: p.color,
            boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
          }}
          animate={{
            y: [0, -28, 0],
            x: [0, p.id % 2 === 0 ? 12 : -12, 0],
            opacity: [0.25, 0.9, 0.25],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
