import { motion } from 'framer-motion';

export default function InsightPanel({ insights }) {
  return (
    <motion.div 
      className="insight"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Key Insights
      </motion.h3>
      <div>
        {insights.map((insight, index) => (
          <motion.p 
            key={index} 
            style={{ marginBottom: index < insights.length - 1 ? '1rem' : 0 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <strong>{insight.title}:</strong> {insight.text}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}
