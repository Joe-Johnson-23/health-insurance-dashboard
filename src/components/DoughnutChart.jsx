import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart({ labels, data, colors, centerText }) {
  const chartData = {
    labels,
    datasets: [{
      data,
      backgroundColor: colors,
      borderColor: colors.map(c => c + '80'),
      borderWidth: 2,
      hoverOffset: 15,
      cutout: '65%'
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1500,
      easing: 'easeOutQuart'
    },
    plugins: {
      legend: {
        position: 'bottom',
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
        callbacks: {
          label: function(context) {
            return ` ${context.label}: ${context.parsed}%`;
          }
        }
      }
    }
  };

  // Plugin for center text
  const centerTextPlugin = {
    id: 'centerText',
    beforeDraw: (chart) => {
      if (centerText) {
        const { ctx, width, height } = chart;
        ctx.save();
        ctx.font = "bold 24px 'DM Sans', sans-serif";
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(centerText.value, width / 2, height / 2 - 10);
        ctx.font = "14px 'DM Sans', sans-serif";
        ctx.fillStyle = '#8892b0';
        ctx.fillText(centerText.label, width / 2, height / 2 + 15);
        ctx.restore();
      }
    }
  };

  return <Doughnut data={chartData} options={options} plugins={[centerTextPlugin]} />;
}

