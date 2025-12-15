import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function ChartContainer({ title, children, note, chartId, skipAnimation = false }) {
  const chartRef = useRef(null);

  const handleDownloadPNG = useCallback(() => {
    const canvas = chartRef.current?.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = `${chartId || 'chart'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }, [chartId]);

  const handleShare = useCallback(() => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: title || 'Health Insurance Dashboard',
        url: url
      });
    } else {
      navigator.clipboard.writeText(url);
      // Could add a toast notification here
      alert('Link copied to clipboard!');
    }
  }, [title]);

  // If skipAnimation is true, don't use whileInView (for first chart that should load immediately)
  const animationProps = skipAnimation 
    ? {} 
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
      };

  return (
    <motion.div 
      className="chart-container"
      {...animationProps}
    >
      <div className="chart-header">
        {title && (
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {title}
          </motion.h2>
        )}
        <div className="chart-actions">
          <button 
            className="chart-action-btn" 
            onClick={handleDownloadPNG}
            title="Download as PNG"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Save Image
          </button>
          <button 
            className="chart-action-btn"
            onClick={handleShare}
            title="Share"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3"/>
              <circle cx="6" cy="12" r="3"/>
              <circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
            Share
          </button>
        </div>
      </div>
      <div className="chart-wrapper" ref={chartRef}>{children}</div>
      {note && (
        <motion.p 
          className="legend-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {note}
        </motion.p>
      )}
    </motion.div>
  );
}
