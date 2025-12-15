import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function StackedBarChart({ labels, datasets, yAxisLabel = 'Percentage of Population' }) {
  const data = {
    labels,
    datasets: datasets.map(ds => ({
      ...ds,
      borderRadius: 6,
      borderSkipped: false
    }))
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    // ✨ Animation settings for dynamic loading
    animation: {
      duration: 1200,
      easing: 'easeOutQuart'
    },
    animations: {
      y: {
        type: 'number',
        easing: 'easeOutQuart',
        duration: 1200,
        from: 0, // Grow from bottom
        delay: (context) => {
          // Stagger by bar index
          return context.dataIndex * 150 + context.datasetIndex * 100;
        }
      }
    },
    transitions: {
      active: {
        animation: {
          duration: 200
        }
      }
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          padding: 20,
          font: { size: 13, family: "'DM Sans', sans-serif" },
          usePointStyle: true,
          pointStyle: 'rectRounded'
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
          label: function(context) {
            return ` ${context.dataset.label}: ${context.parsed.y}%`;
          }
        }
      }
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false
        },
        ticks: {
          color: '#8892b0',
          font: { size: 11, family: "'DM Sans', sans-serif" },
          maxRotation: 0,
          callback: function(value, index) {
            // Handle multi-line labels
            const label = this.getLabelForValue(value);
            return label.split('\n');
          }
        }
      },
      y: {
        stacked: true,
        max: 100,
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

  return <Bar data={data} options={options} />;
}
