import { motion } from 'framer-motion';

// Short intro curtain: wordmark rises, then the burgundy panel lifts away.
export default function PageLoader({ onDone }) {
  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.9, delay: 1.15, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={onDone}
      aria-hidden="true"
    >
      <div className="loader__word">
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Nandagopal
        </motion.div>
      </div>
    </motion.div>
  );
}
