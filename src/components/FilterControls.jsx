import { motion } from 'framer-motion';

export default function FilterControls({ 
  educationLevels, 
  activeFilters, 
  onFilterChange,
  yearRange,
  onYearRangeChange,
  availableYears
}) {
  const minYear = Math.min(...availableYears);
  const maxYear = Math.max(...availableYears);

  return (
    <motion.div 
      className="filter-controls"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="filter-section">
        <h4>Education Levels</h4>
        <div className="checkbox-group">
          {Object.entries(educationLevels).map(([key, config], index) => (
            <motion.label 
              key={key} 
              className="checkbox-label"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="checkbox"
                checked={activeFilters.includes(key)}
                onChange={() => onFilterChange(key)}
              />
              <motion.span 
                className="checkbox-dot" 
                style={{ backgroundColor: config.color }}
                animate={{ 
                  scale: activeFilters.includes(key) ? 1.1 : 1,
                  opacity: activeFilters.includes(key) ? 1 : 0.3
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              {config.label}
            </motion.label>
          ))}
        </div>
      </div>
      
      <div className="filter-section">
        <h4>Year Range: <span className="year-display">{yearRange[0]} - {yearRange[1]}</span></h4>
        <div className="range-inputs">
          <div className="range-wrapper">
            <span className="range-label">From</span>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={yearRange[0]}
              onChange={(e) => onYearRangeChange([parseInt(e.target.value), yearRange[1]])}
            />
          </div>
          <div className="range-wrapper">
            <span className="range-label">To</span>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={yearRange[1]}
              onChange={(e) => onYearRangeChange([yearRange[0], parseInt(e.target.value)])}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
