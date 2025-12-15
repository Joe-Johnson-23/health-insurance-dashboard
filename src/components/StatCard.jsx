import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function StatCard({ title, value, change, color, isPositive, index = 0 }) {
  return (
    <motion.div 
      className="stat-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -8,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)"
      }}
    >
      <h3>{title}</h3>
      <div className="value" style={{ color }}>
        <AnimatedCounter value={value} duration={2000} />
      </div>
      <motion.div 
        className={`change ${isPositive ? 'positive' : 'negative'}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 + index * 0.1 }}
      >
        {isPositive ? '↓' : '↑'} {Math.abs(change).toFixed(1)} percentage points since 2010
      </motion.div>
    </motion.div>
  );
}
