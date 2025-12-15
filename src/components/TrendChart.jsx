import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TrendChart({ 
  labels, 
  datasets, 
  yAxisLabel = 'Percentage (%)',
  yMax = 50,
  fill = false 
}) {
  const data = {
    labels,
    datasets: datasets.map(ds => ({
      ...ds,
      borderWidth: 3,
      pointRadius: 5,
      pointHoverRadius: 8,
      tension: 0.3,
      fill: fill,
      backgroundColor: fill ? ds.borderColor + '20' : ds.borderColor + '20'
    }))
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    // ✨ Animation settings for dynamic loading
    animation: {
      duration: 1500,
      easing: 'easeOutQuart',
      delay: (context) => {
        // Stagger animation by dataset index
        return context.datasetIndex * 200;
      }
    },
    animations: {
      x: {
        type: 'number',
        easing: 'easeOutQuart',
        duration: 1500,
        from: NaN, // Start from nothing
        delay: (context) => context.dataIndex * 50
      },
      y: {
        type: 'number',
        easing: 'easeOutQuart',
        duration: 1500,
        from: (context) => context.chart.scales.y.max, // Drop down from top
        delay: (context) => context.dataIndex * 50
      }
    },
    transitions: {
      active: {
        animation: {
          duration: 300
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index'
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          padding: 20,
          font: { size: 13, family: "'DM Sans', sans-serif" },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 15, 26, 0.95)',
        padding: 16,
        titleFont: { size: 14, family: "'DM Sans', sans-serif", weight: '600' },
        bodyFont: { size: 13, family: "'DM Sans', sans-serif" },
        borderColor: 'rgba(0, 212, 255, 0.3)',
        borderWidth: 1,
        cornerRadius: 10,
        displayColors: true,
        boxPadding: 6,
        callbacks: {
          title: (items) => `Year ${items[0].label}`,
          label: function(context) {
            return ` ${context.dataset.label}: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
          drawBorder: false
        },
        ticks: {
          color: '#8892b0',
          font: { size: 12, family: "'DM Sans', sans-serif" }
        }
      },
      y: {
        min: 0,
        max: yMax,
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
          drawBorder: false
        },
        ticks: {
          color: '#8892b0',
          font: { size: 12, family: "'DM Sans', sans-serif" },
          callback: function(value) {
            return value + '%';
          }
        },
        title: {
          display: true,
          text: yAxisLabel,
          color: '#8892b0',
          font: { size: 13, family: "'DM Sans', sans-serif" }
        }
      }
    }
  };

  return <Line data={data} options={options} />;
}
