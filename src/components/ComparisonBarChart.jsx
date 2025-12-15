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

export default function ComparisonBarChart({ labels, datasets, horizontal = true }) {
  const data = {
    labels,
    datasets: datasets.map(ds => ({
      ...ds,
      borderRadius: 6,
      borderSkipped: false,
      barThickness: horizontal ? 25 : undefined
    }))
  };

  const options = {
    indexAxis: horizontal ? 'y' : 'x',
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1200,
      easing: 'easeOutQuart',
      delay: (context) => context.dataIndex * 100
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
        callbacks: {
          label: (context) => ` ${context.dataset.label}: ${context.parsed.x || context.parsed.y}%`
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
          font: { size: 12, family: "'DM Sans', sans-serif" },
          callback: horizontal ? (value) => value + '%' : undefined
        },
        max: horizontal ? 50 : undefined
      },
      y: {
        grid: {
          display: !horizontal,
          color: 'rgba(255, 255, 255, 0.06)'
        },
        ticks: {
          color: '#ccd6f6',
          font: { size: 12, family: "'DM Sans', sans-serif" }
        }
      }
    }
  };

  return <Bar data={data} options={options} />;
}

