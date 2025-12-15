import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function RadarChart({ labels, datasets }) {
  const data = {
    labels,
    datasets: datasets.map(ds => ({
      ...ds,
      borderWidth: 2,
      pointBackgroundColor: ds.borderColor,
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: ds.borderColor,
      pointRadius: 4,
      pointHoverRadius: 6
    }))
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1500,
      easing: 'easeOutQuart'
    },
    scales: {
      r: {
        angleLines: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        pointLabels: {
          color: '#ccd6f6',
          font: { size: 11, family: "'DM Sans', sans-serif" }
        },
        ticks: {
          color: '#8892b0',
          backdropColor: 'transparent',
          font: { size: 10 },
          callback: (value) => value + '%'
        },
        suggestedMin: 0,
        suggestedMax: 50
      }
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#fff',
          padding: 20,
          font: { size: 13, family: "'DM Sans', sans-serif" },
          usePointStyle: true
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
          label: (context) => ` ${context.dataset.label}: ${context.parsed.r}%`
        }
      }
    }
  };

  return <Radar data={data} options={options} />;
}

