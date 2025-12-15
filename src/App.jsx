import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TrendChart from './components/TrendChart';
import StackedBarChart from './components/StackedBarChart';
import StatCard from './components/StatCard';
import ChartContainer from './components/ChartContainer';
import InsightPanel from './components/InsightPanel';
import FilterControls from './components/FilterControls';
import DoughnutChart from './components/DoughnutChart';
import RadarChart from './components/RadarChart';
import ComparisonBarChart from './components/ComparisonBarChart';
import DataTable from './components/DataTable';
import { 
  uninsuredByEducation, 
  coverageByEducation2024, 
  coverageTrends,
  educationLevels,
  calculateRate 
} from './data/healthInsurance';
import {
  illinoisUninsuredByEducation,
  illinoisCoverageByEducation2024,
  educationLevels as ilEducationLevels
} from './data/illinois';
import './App.css';

function App() {
  const allYears = Object.keys(uninsuredByEducation).map(Number);
  
  // State for interactive filters
  const [activeEducationLevels, setActiveEducationLevels] = useState(
    Object.keys(educationLevels)
  );
  const [yearRange, setYearRange] = useState([
    Math.min(...allYears), 
    Math.max(...allYears)
  ]);

  // Filter education levels
  const handleFilterChange = (key) => {
    setActiveEducationLevels(prev => 
      prev.includes(key) 
        ? prev.filter(k => k !== key)
        : [...prev, key]
    );
  };

  // Filter years based on range
  const filteredYears = useMemo(() => {
    return allYears.filter(y => y >= yearRange[0] && y <= yearRange[1]);
  }, [yearRange, allYears]);

  // Prepare uninsured trend data
  const trendDatasets = useMemo(() => {
    return Object.entries(educationLevels)
      .filter(([key]) => activeEducationLevels.includes(key))
      .map(([key, config]) => ({
        label: config.label,
        data: filteredYears.map(year => {
          const d = uninsuredByEducation[year][key];
          return calculateRate(d.uninsured, d.total);
        }),
        borderColor: config.color
      }));
  }, [activeEducationLevels, filteredYears]);

  // Prepare coverage breakdown data for bar chart
  const coverageLabels = ['Less than\nHigh School', 'High School\nGraduate', 'Some College /\nAssociate\'s', 'Bachelor\'s\nor Higher'];
  const coverageDatasets = useMemo(() => {
    const keys = Object.keys(coverageByEducation2024);
    return [
      {
        label: 'Private Insurance',
        data: keys.map(key => calculateRate(coverageByEducation2024[key].private, coverageByEducation2024[key].total)),
        backgroundColor: '#1dd1a1'
      },
      {
        label: 'Public Coverage',
        data: keys.map(key => calculateRate(coverageByEducation2024[key].public, coverageByEducation2024[key].total)),
        backgroundColor: '#feca57'
      },
      {
        label: 'Uninsured',
        data: keys.map(key => calculateRate(coverageByEducation2024[key].uninsured, coverageByEducation2024[key].total)),
        backgroundColor: '#ff6b6b'
      }
    ];
  }, []);

  // Prepare insurance type trend data
  const trendYears = Object.keys(coverageTrends).map(Number).filter(y => y >= yearRange[0] && y <= yearRange[1]);
  const typeTrendDatasets = useMemo(() => [
    {
      label: 'Private Insurance',
      data: trendYears.map(y => calculateRate(coverageTrends[y].private, coverageTrends[y].total)),
      borderColor: '#1dd1a1'
    },
    {
      label: 'Public Coverage',
      data: trendYears.map(y => calculateRate(coverageTrends[y].public, coverageTrends[y].total)),
      borderColor: '#feca57'
    },
    {
      label: 'Uninsured',
      data: trendYears.map(y => calculateRate(coverageTrends[y].uninsured, coverageTrends[y].total)),
      borderColor: '#ff6b6b'
    }
  ], [trendYears]);

  // Calculate stats for cards
  const stats = useMemo(() => {
    return Object.entries(educationLevels).map(([key, config]) => {
      const rate2010 = (uninsuredByEducation[2010][key].uninsured / uninsuredByEducation[2010][key].total) * 100;
      const rate2024 = (uninsuredByEducation[2024][key].uninsured / uninsuredByEducation[2024][key].total) * 100;
      const change = rate2024 - rate2010;
      
      return {
        key,
        title: config.label,
        value: rate2024.toFixed(1),
        change,
        color: config.color,
        isPositive: change < 0
      };
    });
  }, []);

  // ============ ILLINOIS DATA ============
  
  // Illinois vs National comparison for 2024
  const comparisonData = useMemo(() => {
    const labels = ['Less than HS', 'High School', 'Some College', 'Bachelor\'s+'];
    const keys = ['lessHS', 'hs', 'someCollege', 'bachelors'];
    
    return {
      labels,
      datasets: [
        {
          label: 'Illinois',
          data: keys.map(key => calculateRate(
            illinoisUninsuredByEducation[2024][key].uninsured,
            illinoisUninsuredByEducation[2024][key].total
          )),
          backgroundColor: '#00d4ff'
        },
        {
          label: 'National',
          data: keys.map(key => calculateRate(
            uninsuredByEducation[2024][key].uninsured,
            uninsuredByEducation[2024][key].total
          )),
          backgroundColor: '#7b2cbf'
        }
      ]
    };
  }, []);

  // Illinois coverage doughnut data
  const illinoisCoverageTotal = useMemo(() => {
    const total = Object.values(illinoisCoverageByEducation2024).reduce((sum, d) => sum + d.total, 0);
    const privateIns = Object.values(illinoisCoverageByEducation2024).reduce((sum, d) => sum + d.private, 0);
    const publicCov = Object.values(illinoisCoverageByEducation2024).reduce((sum, d) => sum + d.public, 0);
    const uninsured = Object.values(illinoisCoverageByEducation2024).reduce((sum, d) => sum + d.uninsured, 0);
    
    return {
      labels: ['Private Insurance', 'Public Coverage', 'Uninsured'],
      data: [
        calculateRate(privateIns, total),
        calculateRate(publicCov, total),
        calculateRate(uninsured, total)
      ],
      colors: ['#1dd1a1', '#feca57', '#ff6b6b'],
      uninsuredRate: calculateRate(uninsured, total)
    };
  }, []);

  // Radar chart data - Illinois vs National by education
  const radarData = useMemo(() => {
    const labels = ['Less than HS', 'High School', 'Some College', 'Bachelor\'s+'];
    const keys = ['lessHS', 'hs', 'someCollege', 'bachelors'];
    
    return {
      labels,
      datasets: [
        {
          label: 'Illinois 2024',
          data: keys.map(key => calculateRate(
            illinoisUninsuredByEducation[2024][key].uninsured,
            illinoisUninsuredByEducation[2024][key].total
          )),
          borderColor: '#00d4ff',
          backgroundColor: 'rgba(0, 212, 255, 0.2)',
          fill: true
        },
        {
          label: 'Illinois 2010',
          data: keys.map(key => calculateRate(
            illinoisUninsuredByEducation[2010][key].uninsured,
            illinoisUninsuredByEducation[2010][key].total
          )),
          borderColor: '#ff6b6b',
          backgroundColor: 'rgba(255, 107, 107, 0.1)',
          fill: true
        }
      ]
    };
  }, []);

  // Illinois coverage by education (stacked bar)
  const illinoisCoverageByEducationData = useMemo(() => {
    const keys = Object.keys(illinoisCoverageByEducation2024);
    return [
      {
        label: 'Private Insurance',
        data: keys.map(key => calculateRate(illinoisCoverageByEducation2024[key].private, illinoisCoverageByEducation2024[key].total)),
        backgroundColor: '#1dd1a1'
      },
      {
        label: 'Public Coverage',
        data: keys.map(key => calculateRate(illinoisCoverageByEducation2024[key].public, illinoisCoverageByEducation2024[key].total)),
        backgroundColor: '#feca57'
      },
      {
        label: 'Uninsured',
        data: keys.map(key => calculateRate(illinoisCoverageByEducation2024[key].uninsured, illinoisCoverageByEducation2024[key].total)),
        backgroundColor: '#ff6b6b'
      }
    ];
  }, []);

  const insights = [
    {
      title: 'Education Gap Persists',
      text: 'Adults without a high school diploma are consistently 5-6x more likely to be uninsured compared to those with a bachelor\'s degree or higher.'
    },
    {
      title: 'ACA Impact',
      text: 'The Affordable Care Act (2014) dramatically reduced uninsured rates across all education levels, with the largest percentage point drop among those with less than high school education (from ~43% to ~28%).'
    },
    {
      title: 'Recent Trends',
      text: 'After reaching historic lows in 2021-2022, uninsured rates have slightly increased across all education levels in 2023-2024.'
    },
    {
      title: 'Private vs Public Coverage',
      text: 'College graduates rely heavily on private insurance (90%), while those without a high school diploma have much higher public coverage rates (35%) and are more likely to be uninsured (28%).'
    },
    {
      title: 'Coverage Mix Shift',
      text: 'Public coverage (Medicaid, Medicare) grew significantly from 13% in 2010 to a peak of 22% in 2022-2023, largely due to ACA Medicaid expansion.'
    }
  ];

  const illinoisInsights = [
    {
      title: 'Illinois Outperforms National Average',
      text: 'Illinois consistently has lower uninsured rates than the national average across all education levels, benefiting from Medicaid expansion under the ACA.'
    },
    {
      title: 'Dramatic Improvement Since 2010',
      text: 'The radar chart shows Illinois reduced uninsured rates by 40-50% across all education levels since 2010, with the most educated seeing the smallest gap (already low).'
    },
    {
      title: 'Coverage Mix',
      text: `Illinois adults (26-64) are ${illinoisCoverageTotal.data[0]}% privately insured, ${illinoisCoverageTotal.data[1]}% publicly covered, and only ${illinoisCoverageTotal.data[2]}% uninsured.`
    }
  ];

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Uninsured Rate by Education Level</h1>
        <p className="subtitle">
          U.S. Adults (25-64 years) • 2010-2024 • Source: American Community Survey (Table B27019)
        </p>
      </motion.div>

      <FilterControls
        educationLevels={educationLevels}
        activeFilters={activeEducationLevels}
        onFilterChange={handleFilterChange}
        yearRange={yearRange}
        onYearRangeChange={setYearRange}
        availableYears={allYears}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <ChartContainer
          chartId="uninsured-trend"
          note={
            <>
              Note: <span className="highlight">2020 data unavailable</span> due to COVID-19 survey disruption.
              The Affordable Care Act marketplace opened in <span className="highlight">2014</span>.
            </>
          }
          skipAnimation={true}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeEducationLevels.join('-')}-${yearRange.join('-')}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%' }}
            >
              <TrendChart
                labels={filteredYears}
                datasets={trendDatasets}
                yAxisLabel="Uninsured Rate (%)"
                yMax={50}
              />
            </motion.div>
          </AnimatePresence>
        </ChartContainer>
      </motion.div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={stat.key} {...stat} index={index} />
        ))}
      </div>

      <ChartContainer
        chartId="coverage-breakdown"
        title="Insurance Type by Education Level (2024)"
        note={
          <>
            Shows percentage of adults (26-64) with <span className="highlight">private insurance</span>,{' '}
            <span className="highlight" style={{ color: '#feca57' }}>public coverage</span>, or{' '}
            <span className="highlight" style={{ color: '#ff6b6b' }}>no insurance</span> by education level.
          </>
        }
      >
        <StackedBarChart
          labels={coverageLabels}
          datasets={coverageDatasets}
        />
      </ChartContainer>

      <ChartContainer
        chartId="coverage-trends"
        title="Insurance Type Trends Over Time (2010-2024)"
        note={
          <>
            Shows how <span className="highlight" style={{ color: '#1dd1a1' }}>private insurance</span>,{' '}
            <span className="highlight" style={{ color: '#feca57' }}>public coverage</span>, and{' '}
            <span className="highlight" style={{ color: '#ff6b6b' }}>uninsured</span> rates have shifted for all adults (26-64) over time.
          </>
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={yearRange.join('-')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ height: '100%' }}
          >
            <TrendChart
              labels={trendYears}
              datasets={typeTrendDatasets}
              yAxisLabel="Percentage of Population"
              yMax={80}
              fill={true}
            />
          </motion.div>
        </AnimatePresence>
      </ChartContainer>

      <InsightPanel insights={insights} />

      {/* ============ ILLINOIS SECTION ============ */}
      <motion.div
        className="section-divider"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="divider-icon">🏛️</span>
        <h2>Illinois Deep Dive</h2>
        <p>State-level analysis compared to national trends</p>
      </motion.div>

      <div className="charts-row">
        <ChartContainer
          chartId="illinois-comparison"
          title="Illinois vs National (2024)"
          note={
            <>
              Uninsured rates by education level: <span className="highlight">Illinois</span> vs{' '}
              <span className="highlight" style={{ color: '#7b2cbf' }}>National average</span>
            </>
          }
        >
          <ComparisonBarChart
            labels={comparisonData.labels}
            datasets={comparisonData.datasets}
            horizontal={true}
          />
        </ChartContainer>

        <ChartContainer
          chartId="illinois-coverage"
          title="Illinois Coverage Breakdown (2024)"
          note="Distribution of insurance types for Illinois adults (26-64)"
        >
          <DoughnutChart
            labels={illinoisCoverageTotal.labels}
            data={illinoisCoverageTotal.data}
            colors={illinoisCoverageTotal.colors}
            centerText={{
              value: illinoisCoverageTotal.uninsuredRate + '%',
              label: 'Uninsured'
            }}
          />
        </ChartContainer>
      </div>

      <ChartContainer
        chartId="illinois-radar"
        title="Illinois Progress: 2010 vs 2024"
        note={
          <>
            Radar chart showing uninsured rate reduction across education levels.
            <span className="highlight"> Closer to center = lower uninsured rate (better)</span>
          </>
        }
      >
        <RadarChart
          labels={radarData.labels}
          datasets={radarData.datasets}
        />
      </ChartContainer>

      <ChartContainer
        chartId="illinois-education-coverage"
        title="Illinois: Insurance Type by Education Level (2024)"
        note={
          <>
            Shows how coverage varies by education in Illinois: <span className="highlight" style={{ color: '#1dd1a1' }}>private insurance</span>,{' '}
            <span className="highlight" style={{ color: '#feca57' }}>public coverage</span>, and{' '}
            <span className="highlight" style={{ color: '#ff6b6b' }}>uninsured</span> rates.
          </>
        }
      >
        <StackedBarChart
          labels={['Less than\nHigh School', 'High School\nGraduate', 'Some College /\nAssociate\'s', 'Bachelor\'s\nor Higher']}
          datasets={illinoisCoverageByEducationData}
        />
      </ChartContainer>

      <InsightPanel insights={illinoisInsights} />

      {/* ============ DATA EXPLORER SECTION ============ */}
      <motion.div
        className="section-divider"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="divider-icon">📊</span>
        <h2>Data Explorer</h2>
        <p>View and download the complete datasets</p>
      </motion.div>

      <motion.div
        className="data-explorer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <DataTable
          title="National Uninsured Rates by Education (2010-2024)"
          filename="national_uninsured_by_education"
          headers={['Year', 'Less than HS (%)', 'High School (%)', 'Some College (%)', "Bachelor's+ (%)"]}
          rows={Object.entries(uninsuredByEducation).map(([year, data]) => [
            year,
            calculateRate(data.lessHS.uninsured, data.lessHS.total),
            calculateRate(data.hs.uninsured, data.hs.total),
            calculateRate(data.someCollege.uninsured, data.someCollege.total),
            calculateRate(data.bachelors.uninsured, data.bachelors.total)
          ])}
        />

        <DataTable
          title="National Coverage by Education (2024)"
          filename="national_coverage_2024"
          headers={['Education Level', 'Total Population', 'Private (%)', 'Public (%)', 'Uninsured (%)']}
          rows={Object.entries(coverageByEducation2024).map(([key, data]) => [
            educationLevels[key].label,
            data.total.toLocaleString(),
            calculateRate(data.private, data.total),
            calculateRate(data.public, data.total),
            calculateRate(data.uninsured, data.total)
          ])}
        />

        <DataTable
          title="National Coverage Trends (2010-2024)"
          filename="national_coverage_trends"
          headers={['Year', 'Total Population', 'Private (%)', 'Public (%)', 'Uninsured (%)']}
          rows={Object.entries(coverageTrends).map(([year, data]) => [
            year,
            data.total.toLocaleString(),
            calculateRate(data.private, data.total),
            calculateRate(data.public, data.total),
            calculateRate(data.uninsured, data.total)
          ])}
        />

        <DataTable
          title="Illinois Uninsured Rates by Education (2010-2024)"
          filename="illinois_uninsured_by_education"
          headers={['Year', 'Less than HS (%)', 'High School (%)', 'Some College (%)', "Bachelor's+ (%)"]}
          rows={Object.entries(illinoisUninsuredByEducation).map(([year, data]) => [
            year,
            calculateRate(data.lessHS.uninsured, data.lessHS.total),
            calculateRate(data.hs.uninsured, data.hs.total),
            calculateRate(data.someCollege.uninsured, data.someCollege.total),
            calculateRate(data.bachelors.uninsured, data.bachelors.total)
          ])}
        />

        <DataTable
          title="Illinois Coverage by Education (2024)"
          filename="illinois_coverage_2024"
          headers={['Education Level', 'Total Population', 'Private (%)', 'Public (%)', 'Uninsured (%)']}
          rows={Object.entries(illinoisCoverageByEducation2024).map(([key, data]) => [
            ilEducationLevels[key].label,
            data.total.toLocaleString(),
            calculateRate(data.private, data.total),
            calculateRate(data.public, data.total),
            calculateRate(data.uninsured, data.total)
          ])}
        />

        <div className="download-all-container">
          <button 
            className="download-all-btn"
            onClick={() => {
              // Download all datasets as a zip would require a library
              // For now, alert the user to download individually
              alert('Click each table above to expand and download individual CSV files.');
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7,10 12,15 17,10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download All Data
          </button>
        </div>
      </motion.div>

      <motion.footer
        className="dashboard-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <p>Data Source: U.S. Census Bureau, American Community Survey (Table B27019)</p>
        <p>Built with React, Chart.js & Framer Motion</p>
      </motion.footer>
    </div>
  );
}

export default App;
